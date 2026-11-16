const prisma = require("../../config/prisma");

const countrySelect = {
  id: true,
  name: true,
  iso2: true,
  iso3: true,
  regionId: true,
  subregionId: true,
  phonecode: true,
  currency: true,
};

const create = async (data) => {
  return prisma.place.create({
    data,
    include: {
      country: {
        select: countrySelect,
      },
      createdBy: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
        },
      },
    },
  });
};

const findAll = async ({ countryId } = {}) => {
  return prisma.place.findMany({
    where: countryId !== undefined && countryId !== null
      ? {
          countryId,
        }
      : undefined,
    include: {
      country: {
        select: countrySelect,
      },
      createdBy: {
        select: {
          id: true,
          name: true,
          role: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

const findById = async (id) => {
  return prisma.place.findUnique({
    where: {
      id,
    },
    include: {
      country: {
        select: countrySelect,
      },
      createdBy: {
        select: {
          id: true,
          name: true,
          role: true,
        },
      },
    },
  });
};

module.exports = {
  create,
  findAll,
  findById,
};
