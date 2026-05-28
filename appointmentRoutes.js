const express = require("express");
const router = express.Router();

const {
  createAppointment,
  getAppointments
} = require("../controllers/appointmentController");

const authMiddleware = require("../middleware/authMiddleware");

// 🔐 BOOK (LOGIN REQUIRED)
router.post("/", authMiddleware, createAppointment);

// 🔐 VIEW (DOCTOR ONLY)
router.get("/", authMiddleware, getAppointments);

module.exports = router;