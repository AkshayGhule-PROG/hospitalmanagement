const express = require("express");
const { v4: uuidv4 } = require("uuid");
const router = express.Router();

let appointments = [
  { id: "a-001", patientName: "Rajesh Kumar", doctorName: "Dr. Anjali Sharma", date: "2026-02-24", time: "10:00 AM", status: "Scheduled", type: "OPD" },
  { id: "a-002", patientName: "Sunita Patil", doctorName: "Dr. Vikram Joshi", date: "2026-02-23", time: "02:30 PM", status: "Completed", type: "Follow-up" },
  { id: "a-003", patientName: "Mohan Desai", doctorName: "Dr. Priya Nair", date: "2026-02-25", time: "11:00 AM", status: "Scheduled", type: "OPD" },
];

// GET /api/appointments
router.get("/", (req, res) => {
  const { status, date } = req.query;
  let result = [...appointments];
  if (status) result = result.filter((a) => a.status.toLowerCase() === status.toLowerCase());
  if (date) result = result.filter((a) => a.date === date);
  res.json({ total: result.length, appointments: result });
});

// GET /api/appointments/:id
router.get("/:id", (req, res) => {
  const appt = appointments.find((a) => a.id === req.params.id);
  if (!appt) return res.status(404).json({ error: "Appointment not found" });
  res.json(appt);
});

// POST /api/appointments
router.post("/", (req, res) => {
  const { patientName, doctorName, date, time, type } = req.body;
  if (!patientName || !doctorName || !date || !time) {
    return res.status(400).json({ error: "patientName, doctorName, date and time are required" });
  }
  const newAppt = {
    id: `a-${uuidv4().slice(0, 6)}`,
    patientName, doctorName, date, time,
    status: "Scheduled",
    type: type || "OPD",
  };
  appointments.push(newAppt);
  res.status(201).json({ message: "Appointment booked", appointment: newAppt });
});

// PATCH /api/appointments/:id/status
router.patch("/:id/status", (req, res) => {
  const appt = appointments.find((a) => a.id === req.params.id);
  if (!appt) return res.status(404).json({ error: "Appointment not found" });
  appt.status = req.body.status || appt.status;
  res.json({ message: "Status updated", appointment: appt });
});

module.exports = router;
