const { pool } = require("../database/postgres/pool");
const AppError = require("../../domain/errors/app-error");

function mapUser(row) {
  if (!row) return null;
  return {
    id: row.id,
    email: row.email,
    fullName: row.full_name,
    role: row.role_code,
    departmentId: row.department_id,
    avatarUrl: row.avatar_url || null,
    isActive: row.is_active,
    lastLoginAt: row.last_login_at,
    createdAt: row.created_at,
    permissions: row.permissions || [],
    passwordHash: row.password_hash,
  };
}

const SELECT_USER = `
  SELECT u.id, u.email, u.full_name, u.password_hash, u.department_id, u.avatar_url,
         u.is_active, u.last_login_at, u.created_at, r.code AS role_code,
         COALESCE(array_agg(DISTINCT p.code) FILTER (WHERE p.code IS NOT NULL), '{}') AS permissions
  FROM users u
  JOIN roles r ON r.id = u.role_id
  LEFT JOIN role_permissions rp ON rp.role_id = r.id
  LEFT JOIN permissions p ON p.id = rp.permission_id
`;

const userRepository = {
  async findAuthenticationByEmail(email) {
    const result = await pool.query(`${SELECT_USER} WHERE lower(u.email) = $1 GROUP BY u.id, r.code`, [email]);
    return mapUser(result.rows[0]);
  },

  async findAuthenticationById(id) {
    const result = await pool.query(`${SELECT_USER} WHERE u.id = $1 GROUP BY u.id, r.code`, [id]);
    return mapUser(result.rows[0]);
  },

  async updateLastLogin(id) {
    await pool.query("UPDATE users SET last_login_at = now(), updated_at = now() WHERE id = $1", [id]);
  },

  async updateProfile(id, fullName) {
    const result = await pool.query(
      "UPDATE users SET full_name = $2, updated_at = now() WHERE id = $1 AND is_active = true RETURNING id, email, full_name",
      [id, fullName],
    );
    const row = result.rows[0];
    return row ? { id: row.id, email: row.email, fullName: row.full_name } : null;
  },

  async updateAvatarUrl(id, avatarUrl) {
    const result = await pool.query(
      "UPDATE users SET avatar_url = $2, updated_at = now() WHERE id = $1 AND is_active = true RETURNING id, email, full_name, avatar_url",
      [id, avatarUrl],
    );
    const row = result.rows[0];
    return row ? { id: row.id, email: row.email, fullName: row.full_name, avatarUrl: row.avatar_url } : null;
  },

  async create({ email, fullName, passwordHash, role, departmentId }) {
    const result = await pool.query(
      `INSERT INTO users (email, full_name, password_hash, role_id, department_id)
       SELECT $1, $2, $3, r.id, $5 FROM roles r WHERE r.code = $4
       RETURNING id, email, full_name, department_id, is_active, created_at`,
      [email, fullName, passwordHash, role, departmentId],
    );
    const row = result.rows[0];
    return { id: row.id, email: row.email, fullName: row.full_name, departmentId: row.department_id, isActive: row.is_active, createdAt: row.created_at, role };
  },

  async list({ search, role, active, limit, offset }) {
    const values = [];
    const conditions = [];
    if (search) {
      values.push(`%${search}%`);
      conditions.push(`(u.email ILIKE $${values.length} OR u.full_name ILIKE $${values.length})`);
    }
    if (role) {
      values.push(role);
      conditions.push(`r.code = $${values.length}`);
    }
    if (active !== undefined) {
      values.push(active);
      conditions.push(`u.is_active = $${values.length}`);
    }
    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
    const countResult = await pool.query(
      `SELECT count(*)::int AS total FROM users u JOIN roles r ON r.id = u.role_id ${where}`,
      values,
    );
    values.push(limit, offset);
    const result = await pool.query(
      `SELECT u.id, u.email, u.full_name, u.department_id, u.is_active, u.created_at, r.code AS role_code
       FROM users u JOIN roles r ON r.id = u.role_id ${where}
       ORDER BY u.created_at DESC LIMIT $${values.length - 1} OFFSET $${values.length}`,
      values,
    );
    return {
      total: countResult.rows[0].total,
      items: result.rows.map((row) => ({ id: row.id, email: row.email, fullName: row.full_name, role: row.role_code, departmentId: row.department_id, isActive: row.is_active, createdAt: row.created_at })),
    };
  },

  async setActive(id, isActive, actorId, actorRole) {
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      await client.query("SELECT pg_advisory_xact_lock($1)", [714202606]);
      const target = await client.query(
        `SELECT u.id, r.code AS role_code FROM users u JOIN roles r ON r.id = u.role_id WHERE u.id = $1 FOR UPDATE`,
        [id],
      );
      if (!target.rows[0]) {
        await client.query("ROLLBACK");
        return null;
      }
      if (target.rows[0].role_code === "SUPER_ADMIN" && actorRole !== "SUPER_ADMIN") {
        throw new AppError("Only a super administrator can change another super administrator account.", 403, "FORBIDDEN");
      }
      if (actorId === id && !isActive) throw new AppError("You cannot deactivate your own account.", 400, "SELF_DEACTIVATION");
      if (!isActive && target.rows[0].role_code === "SUPER_ADMIN") {
        const count = await client.query(
          `SELECT count(*)::int AS count FROM users u JOIN roles r ON r.id = u.role_id
           WHERE r.code = 'SUPER_ADMIN' AND u.is_active = true`,
        );
        if (count.rows[0].count <= 1) throw new AppError("The last active super administrator cannot be deactivated.", 409, "LAST_SUPER_ADMIN");
      }
      const result = await client.query(
        `UPDATE users SET is_active = $2, updated_at = now() WHERE id = $1
         RETURNING id, email, full_name, is_active, updated_at`,
        [id, isActive],
      );
      await client.query("COMMIT");
      const row = result.rows[0];
      return { id: row.id, email: row.email, fullName: row.full_name, isActive: row.is_active, updatedAt: row.updated_at };
    } catch (error) {
      await client.query("ROLLBACK").catch(() => {});
      throw error;
    } finally {
      client.release();
    }
  },
};

module.exports = { userRepository };
