const prisma = require("../config/prisma");

// ================= REGISTER LAB =================
exports.registerLab = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existing = await prisma.lab.findFirst({
      where: { email }
    });

    if (existing) {
      return res.status(400).json({ message: "Lab already exists" });
    }

    const lab = await prisma.lab.create({
      data: {
        name,
        email,
        password,
        approved: false
      }
    });

    res.json({
      message: "Lab registered, waiting for approval",
      lab
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ================= GET PENDING LABS =================
exports.getPendingLabs = async (req, res) => {
  const labs = await prisma.lab.findMany({
    where: { approved: false }
  });

  res.json(labs);
};

// ================= APPROVE LAB =================
exports.approveLab = async (req, res) => {
  const { labId } = req.body;

  const lab = await prisma.lab.update({
    where: { id: labId },
    data: { approved: true }
  });

  res.json({ message: "Lab approved", lab });
};

// ================= DELETE LAB =================
exports.deleteLab = async (req, res) => {
  const { labId } = req.body;

  await prisma.lab.delete({
    where: { id: labId }
  });

  res.json({ message: "Lab deleted" });
};