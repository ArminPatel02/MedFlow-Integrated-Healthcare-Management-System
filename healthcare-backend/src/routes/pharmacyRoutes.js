const express = require("express");
const router = express.Router();
const { registerPharmacy } = require("../controllers/pharmacyController");

router.post("/register", registerPharmacy);

module.exports = router;