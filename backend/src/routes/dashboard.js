const express = require("express");
const router = express.Router();

// GET /api/dashboard/stats
router.get("/stats", (req, res) => {
  // Static seed stats — replace with real DB aggregations later
  res.json({
    totalPatients: 3,
    totalDoctors: 4,
    appointmentsToday: 2,
    icuOccupancy: 2,
    generalWardOccupancy: 1,
    availableDoctors: 3,
    pendingAppointments: 2,
    completedAppointments: 1,
    updatedAt: new Date().toISOString(),
  });
});

module.exports = router;
