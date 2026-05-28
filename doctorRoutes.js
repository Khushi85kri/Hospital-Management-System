const express = require("express");
const router = express.Router();
const Doctor = require("../models/Doctor");

// 🔍 GET all doctors
router.get("/", async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ➕ ADD doctor
router.post("/", async (req, res) => {
  try {
    const newDoctor = new Doctor(req.body);
    await newDoctor.save();
    res.json(newDoctor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;