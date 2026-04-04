const prisma = require("../config/prisma");

exports.registerLab = async (req, res) => {
  const { name, license } = req.body;

  const lab = await prisma.lab.create({
    data: { name, license }
  });

  res.json(lab);
};