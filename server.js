require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ✅ ROOT ROUTE (yaha rakho)
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});


// Routes
app.use("/api/patients", require("./src/routes/patientRoutes"));
app.use("/api/doctors", require("./src/routes/doctorRoutes"));
app.use("/api/appointments", require("./src/routes/appointmentRoutes"));
app.use("/api/auth", require("./src/routes/authRoutes"));

// DB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log(err));

// Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} 🚀`);
});