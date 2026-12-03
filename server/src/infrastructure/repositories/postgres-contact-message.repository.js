const { pool } = require("../database/postgres/pool");

function mapContactMessage(row) {
  if (!row) return null;

  return {
    id: row.id,
    name: row.name,
    email: row.email,
    subject: row.subject,
    message: row.message,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

const contactMessageRepository = {
  // Public contact form: save a new citizen message.
  async create({ name, email, subject, message }) {
    const result = await pool.query(
      `INSERT INTO contact_messages (name, email, subject, message)
       VALUES ($1, $2, $3, $4)
       RETURNING id, created_at`,
      [name, email, subject, message],
    );

    return {
      id: result.rows[0].id,
      createdAt: result.rows[0].created_at,
    };
  },

  // Admin inbox: list messages with search, status, and pagination.
  async list({ search, status, limit, offset }) {
    const values = [];
    const conditions = [];

    if (status) {
      values.push(status);
      conditions.push(`status = $${values.length}`);
    }

    if (search) {
      values.push(`%${search}%`);
      conditions.push(
        `(name ILIKE $${values.length}
          OR email ILIKE $${values.length}
          OR subject ILIKE $${values.length}
          OR message ILIKE $${values.length})`,
      );
    }

    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

    const countResult = await pool.query(
      `SELECT count(*)::int AS total
       FROM contact_messages
       ${where}`,
      values,
    );

    values.push(limit, offset);

    const result = await pool.query(
      `SELECT id, name, email, subject, message, status,
              created_at, updated_at
       FROM contact_messages
       ${where}
       ORDER BY created_at DESC
       LIMIT $${values.length - 1}
       OFFSET $${values.length}`,
      values,
    );

    return {
      total: countResult.rows[0].total,
      items: result.rows.map(mapContactMessage),
    };
  },

  // Admin inbox: count messages by status.
  async countByStatus() {
    const result = await pool.query(
      `SELECT
         count(*)::int AS total,
         count(*) FILTER (WHERE status = 'NEW')::int AS new,
         count(*) FILTER (WHERE status = 'IN_PROGRESS')::int AS in_progress,
         count(*) FILTER (WHERE status = 'RESOLVED')::int AS resolved
       FROM contact_messages`,
    );

    const row = result.rows[0];

    return {
      total: row.total,
      new: row.new,
      inProgress: row.in_progress,
      resolved: row.resolved,
    };
  },

  // Admin inbox: find one message.
  async findById(id) {
    const result = await pool.query(
      `SELECT id, name, email, subject, message, status,
              created_at, updated_at
       FROM contact_messages
       WHERE id = $1`,
      [id],
    );

    return mapContactMessage(result.rows[0]);
  },

  // Admin inbox: update message status.
  async updateStatus(id, status) {
    const result = await pool.query(
      `UPDATE contact_messages
       SET status = $2, updated_at = now()
       WHERE id = $1
       RETURNING id, name, email, subject, message, status,
                 created_at, updated_at`,
      [id, status],
    );

    return mapContactMessage(result.rows[0]);
  },
};

module.exports = { contactMessageRepository };
