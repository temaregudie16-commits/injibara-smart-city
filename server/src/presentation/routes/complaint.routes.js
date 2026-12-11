const express = require("express");
const { pool } = require("../../infrastructure/database/postgres/pool");
const { authenticate, requirePermission } = require("../../shared/middleware/authentication.middleware");
const router = express.Router();
const statuses = ["SUBMITTED", "IN_REVIEW", "IN_PROGRESS", "RESOLVED", "REJECTED"];
const citizen = (req) => req.user?.role === "CITIZEN";
const validId = (id) => /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id);
router.use(authenticate);

router.post("/", requirePermission("complaints:write"), async (req, res, next) => {
  try {
    const { title, description, category, location } = req.body || {};
    if (![title, description, category, location].every(v => typeof v === "string" && v.trim())) {
      return res.status(400).json({ success: false, message: "Title, description, category and location are required." });
    }
    if (title.trim().length > 160 || description.trim().length > 10000 || category.trim().length > 80 || location.trim().length > 240) {
      return res.status(400).json({ success: false, message: "A field exceeds its maximum length." });
    }
    const result = await pool.query(
      `INSERT INTO complaints (citizen_id,title,description,category,location)
       VALUES ($1,$2,$3,$4,$5)
       RETURNING id,title,description,category,location,status,created_at AS "createdAt"`,
      [req.user.id,title.trim(),description.trim(),category.trim(),location.trim()]
    );
    return res.status(201).json({ success: true, message: "Complaint submitted.", data: result.rows[0] });
  } catch (e) { return next(e); }
});

router.get("/statistics", requirePermission("complaints:read"), async (req, res, next) => {
  try {
    if (citizen(req)) return res.status(403).json({ success: false, message: "Staff access required." });
    const result = await pool.query(
      `SELECT COUNT(*)::int AS total,
       COUNT(*) FILTER (WHERE status='SUBMITTED')::int AS submitted,
       COUNT(*) FILTER (WHERE status='IN_REVIEW')::int AS in_review,
       COUNT(*) FILTER (WHERE status='IN_PROGRESS')::int AS in_progress,
       COUNT(*) FILTER (WHERE status='RESOLVED')::int AS resolved,
       COUNT(*) FILTER (WHERE status='REJECTED')::int AS rejected FROM complaints`
    );
    return res.json({ success: true, data: result.rows[0] });
  } catch (e) { return next(e); }
});

router.get("/", requirePermission("complaints:read"), async (req, res, next) => {
  try {
    const status = String(req.query.status || "");
    const search = String(req.query.search || "").trim();
    if (status && !statuses.includes(status)) return res.status(400).json({ success: false, message: "Invalid status." });
    const values = [];
    const where = [];
    if (citizen(req)) { values.push(req.user.id); where.push(`c.citizen_id=$${values.length}`); }
    if (status) { values.push(status); where.push(`c.status=$${values.length}`); }
    if (search) { values.push(`%${search}%`); where.push(`(c.title ILIKE $${values.length} OR c.description ILIKE $${values.length} OR c.location ILIKE $${values.length})`); }
    const limit = Math.min(Math.max(parseInt(req.query.limit,10) || 50,1),100);
    const offset = Math.max(parseInt(req.query.offset,10) || 0,0);
    values.push(limit); const lp = values.length;
    values.push(offset); const op = values.length;
    const result = await pool.query(
      `SELECT c.id,c.citizen_id AS "citizenId",u.full_name AS "citizenName",
       u.email AS "citizenEmail",c.title,c.description,c.category,c.location,
       c.status,c.staff_note AS "staffNote",c.created_at AS "createdAt",c.updated_at AS "updatedAt"
       FROM complaints c JOIN users u ON u.id=c.citizen_id
       ${where.length ? "WHERE " + where.join(" AND ") : ""}
       ORDER BY c.created_at DESC LIMIT $${lp} OFFSET $${op}`, values
    );
    return res.json({ success: true, data: { items: result.rows, limit, offset } });
  } catch (e) { return next(e); }
});

router.get("/:id", requirePermission("complaints:read"), async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid complaint ID." });
    const values = [req.params.id];
    let owner = "";
    if (citizen(req)) { values.push(req.user.id); owner = " AND c.citizen_id=$2"; }
    const result = await pool.query(
      `SELECT c.id,c.citizen_id AS "citizenId",c.title,c.description,c.category,c.location,
       c.status,c.staff_note AS "staffNote",c.created_at AS "createdAt"
       FROM complaints c WHERE c.id=$1${owner}`, values
    );
    if (!result.rowCount) return res.status(404).json({ success: false, message: "Complaint not found." });
    return res.json({ success: true, data: result.rows[0] });
  } catch (e) { return next(e); }
});

router.patch("/:id/status", requirePermission("complaints:write"), async (req, res, next) => {
  try {
    if (citizen(req)) return res.status(403).json({ success: false, message: "Citizens cannot change complaint status." });
    if (!validId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid complaint ID." });
    const { status, staffNote = "" } = req.body || {};
    if (!statuses.includes(status)) return res.status(400).json({ success: false, message: "Invalid status." });
    if (typeof staffNote !== "string" || staffNote.length > 5000) return res.status(400).json({ success: false, message: "Staff note is invalid." });
    const result = await pool.query(
      `UPDATE complaints SET status=$1,staff_note=$2,updated_at=now()
       WHERE id=$3 RETURNING id,status,staff_note AS "staffNote",updated_at AS "updatedAt"`,
      [status, staffNote.trim() || null, req.params.id]
    );
    if (!result.rowCount) return res.status(404).json({ success: false, message: "Complaint not found." });
    return res.json({ success: true, message: "Complaint updated.", data: result.rows[0] });
  } catch (e) { return next(e); }
});
module.exports = router;