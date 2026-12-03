const express = require("express");
const { pool } = require("../../infrastructure/database/postgres/pool");

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    await pool.query("SELECT 1");

    res.status(200).json({
      success: true,
      status: "ok",
      service: "injibara-smart-city-api",
      checks: { database: "ok" },
      timestamp: new Date().toISOString(),
      requestId: req.requestId,
    });
  } catch (error) {
    next(error);
  }
});

router.get("/live", (req, res) => {
  res.status(200).json({
    success: true,
    status: "live",
    service: "injibara-smart-city-api",
    requestId: req.requestId,
  });
});

module.exports = router;
