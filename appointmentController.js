const Appointment = require("../models/Appointment");

// CREATE
const createAppointment = async (req, res) => {
  try {
    const { patientName, doctorName, date } = req.body;

    if (!patientName || !doctorName || !date) {
      return res.status(400).json({ message: "All fields required" });
    }

    const appointment = new Appointment({
      patientName,
      doctorName,
      date,
      userId: req.user.id
    });

    await appointment.save();

    res.json({ message: "Appointment booked successfully" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET ALL
const getAppointments = async (req, res) => {
  try {
    const data = await Appointment.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createAppointment, getAppointments };