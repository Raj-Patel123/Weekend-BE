const prisma = require("../../config/prisma");

const findAll = async ({ search } = {}) => {
  const where = {};

  if (search && search.trim()) {
    where.name = {
      contains: search.trim(),
      mode: "insensitive",
    };
  }

  return prisma.region.findMany({
    where,
    select: {
      id: true,
      name: true,
    },
    orderBy: {
      name: "asc",
    },
  });
};

const findById = async (id) => {
  return prisma.region.findUnique({
    where: {
      id: BigInt(id),
    },
    select: {
      id: true,
      name: true,
    },
  });
};

module.exports = {
  findAll,
  findById,
};
