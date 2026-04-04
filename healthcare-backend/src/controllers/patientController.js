const prisma = require("../config/prisma");

exports.createPatient = async (req, res) => {
  try {
    const { phone, password } = req.body;

    // ✅ check fields
    if (!phone || !password) {
      return res.status(400).json({ message: "Phone and password required" });
    }

    // ✅ check duplicate
    const existing = await prisma.patient.findUnique({
      where: { phone }
    });

    if (existing) {
      return res.status(400).json({ message: "User already exists" });
    }

    // ✅ create user
    const patient = await prisma.patient.create({
      data: {
        phone,
        password, // 🔥 FIX HERE
        patientId: "PT-" + Math.floor(1000 + Math.random() * 9000)
      }
    });

    res.json(patient);

  } catch (err) {
    console.error("REGISTER ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};