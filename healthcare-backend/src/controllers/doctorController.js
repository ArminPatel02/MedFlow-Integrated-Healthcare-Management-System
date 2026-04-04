const prisma = require("../config/prisma");

exports.registerDoctor = async (req, res) => {
  try {
    const { name, specialization, license } = req.body;

    const doctor = await prisma.doctor.create({
      data: {
        name,
        specialization,
        license,
        approved: false
      }
    });

    res.json(doctor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createPrescription = async (req, res) => {
  try {
    const { patientId, doctorId, notes } = req.body;

    const prescription = await prisma.prescription.create({
      data: {
        patientId,
        doctorId,
        notes,
        fileUrl: req.file.path
      }
    });

    res.json(prescription);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getDoctors = async (req, res) => {
  const doctors = await prisma.doctor.findMany({
    where: { approved: true }
  });

  res.json(doctors);
};

exports.approveDoctor = async (req, res) => {
  const { doctorId } = req.body;

  const doctor = await prisma.doctor.update({
    where: { id: doctorId },
    data: { approved: true }
  });

  res.json(doctor);
};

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