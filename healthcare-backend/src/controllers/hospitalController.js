const prisma = require("../config/prisma");

// ================= REGISTER HOSPITAL =================
exports.registerHospital = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existing = await prisma.hospital.findFirst({
      where: { email }
    });

    if (existing) {
      return res.status(400).json({ message: "Hospital already exists" });
    }

    const hospital = await prisma.hospital.create({
      data: {
        name,
        email,
        password,
        approved: false
      }
    });

    res.json({
      message: "Hospital registered, waiting for approval",
      hospital
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ================= GET PENDING =================
exports.getPendingHospitals = async (req, res) => {
  const hospitals = await prisma.hospital.findMany({
    where: { approved: false }
  });

  res.json(hospitals);
};

// ================= APPROVE =================
exports.approveHospital = async (req, res) => {
  const { hospitalId } = req.body;

  const hospital = await prisma.hospital.update({
    where: { id: hospitalId },
    data: { approved: true }
  });

  res.json({ message: "Hospital approved", hospital });
};

// ================= DELETE =================
exports.deleteHospital = async (req, res) => {
  const { hospitalId } = req.body;

  await prisma.hospital.delete({
    where: { id: hospitalId }
  });

  res.json({ message: "Deleted" });
};