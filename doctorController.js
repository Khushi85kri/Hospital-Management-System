const Doctor = require("../models/Doctor");

// 🔍 GET all doctors
const getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ➕ ADD doctor
const addDoctor = async (req, res) => {
  try {
    const newDoctor = new Doctor(req.body);
    await newDoctor.save();
    res.json(newDoctor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ❌ DELETE doctor
const deleteDoctor = async (req, res) => {
  try {
    await Doctor.findByIdAndDelete(req.params.id);
    res.json({ message: "Doctor deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getAllDoctors,
  addDoctor,
  deleteDoctor
};