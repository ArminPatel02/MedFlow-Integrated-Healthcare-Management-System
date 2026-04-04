const prisma = require("../config/prisma");

exports.registerPharmacy = async (req, res) => {
  const { name, license } = req.body;

  const pharmacy = await prisma.pharmacy.create({
    data: { name, license }
  });

  res.json(pharmacy);
};