const express = require("express");
const router = express.Router();

const { createPatient } = require("../controllers/patientController");

// ✅ ONLY POST
router.post("/register", createPatient);

module.exports = router;