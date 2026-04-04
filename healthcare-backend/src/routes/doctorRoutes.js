const express = require("express");
const router = express.Router();

const { 
  registerDoctor, 
  getDoctors, 
  createPrescription,
  getPendingDoctors,
  approveDoctor
} = require("../controllers/doctorController");

// ✅ ADD THESE
const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

router.post("/register", registerDoctor);
router.get("/", getDoctors);
router.get("/pending", getPendingDoctors);

// 🔐 protected admin route
router.post("/approve", auth, admin, approveDoctor);

module.exports = router;