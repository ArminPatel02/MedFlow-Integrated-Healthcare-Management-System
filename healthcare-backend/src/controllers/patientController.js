const prisma = require("../config/prisma");

// ================= CREATE PATIENT =================
exports.createPatient = async (req, res) => {
  try {
    const { phone, password } = req.body;

    // ✅ VALIDATION
    if (!phone || !password) {
      return res.status(400).json({ message: "Phone and password required" });
    }

    // ✅ CHECK DUPLICATE
    const existing = await prisma.patient.findUnique({
      where: { phone }
    });

    if (existing) {
      return res.status(400).json({ message: "User already exists" });
    }

    // ✅ CREATE PATIENT
    const patient = await prisma.patient.create({
      data: {
        phone,
        password,
        patientId: "PT-" + Date.now().toString().slice(-4) // 🔥 better unique ID
      }
    });

    // ❌ DO NOT SEND PASSWORD BACK
    const { password: _, ...safePatient } = patient;

    res.json({
      message: "Patient registered successfully",
      user: safePatient
    });

  } catch (err) {
    console.error("REGISTER ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};