const prisma = require("../../config/prisma");

const findAll = async ({ regionId, search } = {}) => {
  const where = {};

  if (regionId !== undefined && regionId !== null) {
    where.regionId = BigInt(regionId);
  }

  if (search && search.trim()) {
    where.name = {
      contains: search.trim(),
      mode: "insensitive",
    };
  }

  return prisma.subregion.findMany({
    where,
    select: {
      id: true,
      name: true,
      regionId: true,
    },
    orderBy: {
      name: "asc",
    },
  });
};

const findById = async (id) => {
  return prisma.subregion.findUnique({
    where: {
      id: BigInt(id),
    },
    select: {
      id: true,
      name: true,
      regionId: true,
    },
  });
};

module.exports = {
  findAll,
  findById,
};
