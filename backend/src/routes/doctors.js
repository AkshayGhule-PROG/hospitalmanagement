const express = require("express");
const { v4: uuidv4 } = require("uuid");
const router = express.Router();

let doctors = [
  { id: "d-001", name: "Dr. Anjali Sharma", specialization: "Cardiologist", experience: 12, phone: "9870001111", available: true, opdDays: ["Mon", "Wed", "Fri"] },
  { id: "d-002", name: "Dr. Rajan Mehta", specialization: "Orthopedic", experience: 8, phone: "9870002222", available: true, opdDays: ["Tue", "Thu", "Sat"] },
  { id: "d-003", name: "Dr. Priya Nair", specialization: "Neurologist", experience: 15, phone: "9870003333", available: false, opdDays: ["Mon", "Tue", "Wed"] },
  { id: "d-004", name: "Dr. Vikram Joshi", specialization: "General Physician", experience: 5, phone: "9870004444", available: true, opdDays: ["Mon", "Tue", "Wed", "Thu", "Fri"] },
];

// GET /api/doctors
router.get("/", (req, res) => {
  const { specialization, available } = req.query;
  let result = [...doctors];
  if (specialization) result = result.filter((d) => d.specialization.toLowerCase().includes(specialization.toLowerCase()));
  if (available !== undefined) result = result.filter((d) => d.available === (available === "true"));
  res.json({ total: result.length, doctors: result });
});

// GET /api/doctors/:id
router.get("/:id", (req, res) => {
  const doctor = doctors.find((d) => d.id === req.params.id);
  if (!doctor) return res.status(404).json({ error: "Doctor not found" });
  res.json(doctor);
});

// POST /api/doctors
router.post("/", (req, res) => {
  const { name, specialization, experience, phone, opdDays } = req.body;
  if (!name || !specialization) return res.status(400).json({ error: "name and specialization are required" });
  const newDoctor = {
    id: `d-${uuidv4().slice(0, 6)}`,
    name, specialization,
    experience: Number(experience) || 0,
    phone: phone || "",
    available: true,
    opdDays: opdDays || [],
  };
  doctors.push(newDoctor);
  res.status(201).json({ message: "Doctor added", doctor: newDoctor });
});

module.exports = router;
