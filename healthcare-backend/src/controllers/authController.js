const jwt = require("jsonwebtoken");
const prisma = require("../config/prisma");

// 🔐 COMMON FUNCTION
const generateToken = (id, role) => {
  return jwt.sign(
    { id, role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

// ===================== PATIENT LOGIN =====================
exports.patientLogin = async (req, res) => {
  try {
    const { phone, password } = req.body;
    console.log("PATIENT LOGIN:", req.body);

    const user = await prisma.patient.findUnique({
      where: { phone }
    });

    if (!user || user.password !== password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = generateToken(user.id, "patient");

    res.json({ token, user });

  } catch (error) {
    console.error("PATIENT LOGIN ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ===================== DOCTOR LOGIN =====================
exports.doctorLogin = async (req, res) => {
  try {
    const email = req.body.email.toLowerCase().trim();
    const password = req.body.password;

    console.log("LOGIN INPUT:", email, password);

    const doctor = await prisma.doctor.findFirst({
      where: { email }
    });

    console.log("FOUND DOCTOR:", doctor);

    console.log("DB PASSWORD:", doctor?.password);
    console.log("INPUT PASSWORD:", password);

    if (!doctor || doctor.password !== password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    if (!doctor.approved) {
      return res.status(403).json({ message: "Doctor not approved" });
    }

    const token = require("jsonwebtoken").sign(
      { id: doctor.id, role: "doctor" },
      process.env.JWT_SECRET
    );

    res.json({ token, user: doctor });

  } catch (err) {
    console.error("DOCTOR LOGIN ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ===================== LAB LOGIN =====================
exports.labLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("LAB LOGIN:", req.body);

    const lab = await prisma.lab.findUnique({ where: { email } });

    if (!lab || lab.password !== password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    if (!lab.approved) {
      return res.status(403).json({ message: "Lab not approved" });
    }

    const token = generateToken(lab.id, "lab_head");

    res.json({ token, user: lab });

  } catch (error) {
    console.error("LAB LOGIN ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ===================== PHARMACY LOGIN =====================
exports.pharmacyLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("PHARMACY LOGIN:", req.body);

    const pharmacy = await prisma.pharmacy.findUnique({ where: { email } });

    if (!pharmacy || pharmacy.password !== password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    if (!pharmacy.approved) {
      return res.status(403).json({ message: "Pharmacy not approved" });
    }

    const token = generateToken(pharmacy.id, "pharmacy");

    res.json({ token, user: pharmacy });

  } catch (error) {
    console.error("PHARMACY LOGIN ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ===================== HOSPITAL LOGIN =====================
exports.hospitalLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("HOSPITAL LOGIN:", req.body);

    const hospital = await prisma.hospital.findUnique({ where: { email } });

    if (!hospital || hospital.password !== password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    if (!hospital.approved) {
      return res.status(403).json({ message: "Hospital not approved" });
    }

    const token = generateToken(hospital.id, "hospital");

    res.json({ token, user: hospital });

  } catch (error) {
    console.error("HOSPITAL LOGIN ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ===================== ADMIN LOGIN =====================
exports.adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("ADMIN LOGIN:", req.body);

    if (email === "admin@gmail.com" && password === "admin123") {
      const token = generateToken("admin-id", "admin");

      return res.json({ token });
    }

    res.status(401).json({ message: "Invalid admin credentials" });

  } catch (error) {
    console.error("ADMIN LOGIN ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};