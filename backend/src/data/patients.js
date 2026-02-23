// In-memory store (replace with DB later)
const { v4: uuidv4 } = require("uuid");

let patients = [
  { id: "p-001", name: "Rajesh Kumar", age: 45, gender: "Male", bloodGroup: "O+", phone: "9876543210", condition: "Stable", admittedOn: "2026-02-20", ward: "General" },
  { id: "p-002", name: "Sunita Patil", age: 32, gender: "Female", bloodGroup: "A+", phone: "9812345678", condition: "Under Observation", admittedOn: "2026-02-22", ward: "ICU" },
  { id: "p-003", name: "Mohan Desai", age: 60, gender: "Male", bloodGroup: "B-", phone: "9898765432", condition: "Critical", admittedOn: "2026-02-21", ward: "ICU" },
];

module.exports = patients;
