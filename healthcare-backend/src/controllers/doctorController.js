const prisma = require("../config/prisma");

// ================= REGISTER DOCTOR =================
exports.registerDoctor = async (req, res) => {
  try {
    const { name, specialization, license, email, password } = req.body;

    // 🔥 CHECK IF EXISTS
    const existingDoctor = await prisma.doctor.findFirst({
      where: { email }
    });

    if (existingDoctor) {
      return res.status(400).json({ message: "Doctor already exists" });
    }

    const doctor = await prisma.doctor.create({
      data: {
        name,
        specialization,
        license,
        email,
        password,
        approved: false
      }
    });

    res.json({
      message: "Doctor registered, waiting for approval",
      doctor
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

// ================= CREATE PRESCRIPTION =================
exports.createPrescription = async (req, res) => {
  try {
    const { patientId, doctorId, notes } = req.body;

    const prescription = await prisma.prescription.create({
      data: {
        patientId,
        doctorId,
        notes,
        fileUrl: req.file?.path || ""
      }
    });

    res.json(prescription);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ================= GET APPROVED DOCTORS =================
exports.getDoctors = async (req, res) => {
  try {
    const doctors = await prisma.doctor.findMany({
      where: { approved: true }
    });

    res.json(doctors);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ================= APPROVE DOCTOR =================
exports.approveDoctor = async (req, res) => {
  try {
    const { doctorId } = req.body;

    const doctor = await prisma.doctor.update({
      where: { id: doctorId },
      data: { approved: true }
    });

    res.json({ message: "Doctor approved", doctor });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ================= GET PENDING DOCTORS =================
exports.getPendingDoctors = async (req, res) => {
  try {
    const doctors = await prisma.doctor.findMany({
      where: { approved: false }
    });

    res.json(doctors);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ================= DELETE DOCTOR =================
exports.deleteDoctor = async (req, res) => {
  try {
    const { doctorId } = req.body;

    await prisma.doctor.delete({
      where: { id: doctorId }
    });

    res.json({ message: "Doctor deleted" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};