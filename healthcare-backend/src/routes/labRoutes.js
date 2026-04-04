const express = require("express");
const router = express.Router();
const { registerLab } = require("../controllers/labController");

router.post("/register", registerLab);

module.exports = router;