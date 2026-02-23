const express = require("express");
const { v4: uuidv4 } = require("uuid");
const router = express.Router();
const patients = require("../data/patients");

// GET /api/patients — list all
router.get("/", (req, res) => {
  const { ward, condition, search } = req.query;
  let result = [...patients];

  if (ward) result = result.filter((p) => p.ward.toLowerCase() === ward.toLowerCase());
  if (condition) result = result.filter((p) => p.condition.toLowerCase() === condition.toLowerCase());
  if (search) result = result.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  res.json({ total: result.length, patients: result });
});

// GET /api/patients/:id — single patient
router.get("/:id", (req, res) => {
  const patient = patients.find((p) => p.id === req.params.id);
  if (!patient) return res.status(404).json({ error: "Patient not found" });
  res.json(patient);
});

// POST /api/patients — admit new patient
router.post("/", (req, res) => {
  const { name, age, gender, bloodGroup, phone, condition, ward } = req.body;
  if (!name || !age || !gender) {
    return res.status(400).json({ error: "name, age and gender are required" });
  }
  const newPatient = {
    id: `p-${uuidv4().slice(0, 6)}`,
    name, age: Number(age), gender,
    bloodGroup: bloodGroup || "Unknown",
    phone: phone || "",
    condition: condition || "Stable",
    admittedOn: new Date().toISOString().split("T")[0],
    ward: ward || "General",
  };
  patients.push(newPatient);
  res.status(201).json({ message: "Patient admitted", patient: newPatient });
});

// PUT /api/patients/:id — update patient
router.put("/:id", (req, res) => {
  const idx = patients.findIndex((p) => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Patient not found" });
  patients[idx] = { ...patients[idx], ...req.body, id: patients[idx].id };
  res.json({ message: "Patient updated", patient: patients[idx] });
});

// DELETE /api/patients/:id — discharge patient
router.delete("/:id", (req, res) => {
  const idx = patients.findIndex((p) => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Patient not found" });
  const [discharged] = patients.splice(idx, 1);
  res.json({ message: "Patient discharged", patient: discharged });
});

module.exports = router;
