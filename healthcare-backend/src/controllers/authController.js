const jwt = require("jsonwebtoken");
const prisma = require("../config/prisma");

exports.patientLogin = async (req, res) => {
  const { phone, password } = req.body;

  const user = await prisma.patient.findUnique({
    where: { phone }
  });

  if (!user || user.password !== password) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { id: user.id, role: "patient" },
    process.env.JWT_SECRET
  );

  res.json({ token, user });
};

// ✅ DOCTOR LOGIN
exports.doctorLogin = async (req, res) => {
  const { email, password } = req.body;

  const doctor = await prisma.doctor.findUnique({
    where: { email }
  });

  if (!doctor || doctor.password !== password) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  if (!doctor.approved) {
    return res.status(403).json({ message: "Doctor not approved yet" });
  }

  const token = jwt.sign(
    { id: doctor.id, role: "doctor" },
    process.env.JWT_SECRET
  );

  res.json({ token, user: doctor });
};

// ✅ LAB LOGIN
exports.labLogin = async (req, res) => {
  const { email, password } = req.body;

  const lab = await prisma.lab.findUnique({ where: { email } });

  if (!lab || lab.password !== password) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  if (!lab.approved) {
    return res.status(403).json({ message: "Lab not approved" });
  }

  const token = jwt.sign(
    { id: lab.id, role: "lab_head" },
    process.env.JWT_SECRET
  );

  res.json({ token, user: lab });
};

// ✅ PHARMACY LOGIN
exports.pharmacyLogin = async (req, res) => {
  const { email, password } = req.body;

  const pharmacy = await prisma.pharmacy.findUnique({ where: { email } });

  if (!pharmacy || pharmacy.password !== password) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  if (!pharmacy.approved) {
    return res.status(403).json({ message: "Pharmacy not approved" });
  }

  const token = jwt.sign(
    { id: pharmacy.id, role: "pharmacy" },
    process.env.JWT_SECRET
  );

  res.json({ token, user: pharmacy });
};

// ✅ HOSPITAL LOGIN
exports.hospitalLogin = async (req, res) => {
  const { email, password } = req.body;

  const hospital = await prisma.hospital.findUnique({ where: { email } });

  if (!hospital || hospital.password !== password) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  if (!hospital.approved) {
    return res.status(403).json({ message: "Hospital not approved" });
  }

  const token = jwt.sign(
    { id: hospital.id, role: "hospital" },
    process.env.JWT_SECRET
  );

  res.json({ token, user: hospital });
};

// ✅ ADMIN LOGIN
exports.adminLogin = async (req, res) => {
  const { email, password } = req.body;

  if (email === "admin@gmail.com" && password === "admin123") {
    const token = jwt.sign(
      { role: "admin" },
      process.env.JWT_SECRET
    );

    return res.json({ token });
  }

  res.status(401).json({ message: "Invalid admin credentials" });
};