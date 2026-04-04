const router = require("express").Router();

const {
  patientLogin,
  doctorLogin,
  labLogin,
  pharmacyLogin,
  hospitalLogin,
  adminLogin
} = require("../controllers/authController");

router.post("/patient-login", patientLogin);
router.post("/doctor-login", doctorLogin);
router.post("/lab-login", labLogin);
router.post("/pharmacy-login", pharmacyLogin);
router.post("/hospital-login", hospitalLogin);
router.post("/admin-login", adminLogin);

module.exports = router;