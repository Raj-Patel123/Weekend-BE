const prisma = require("../../config/prisma");

const findAll = async ({
  countryId,
  stateId,
  search,
  limit,
  offset,
} = {}) => {
  const where = {};

  if (countryId !== undefined && countryId !== null) {
    where.countryId = BigInt(countryId);
  }

  if (stateId !== undefined && stateId !== null) {
    where.stateId = BigInt(stateId);
  }

  if (search && search.trim()) {
    where.name = {
      contains: search.trim(),
      mode: "insensitive",
    };
  }

  const queryOptions = {
    where,
    select: {
      id: true,
      name: true,
      stateId: true,
      stateCode: true,
      countryId: true,
      countryCode: true,
      type: true,
      latitude: true,
      longitude: true,
    },
    orderBy: {
      name: "asc",
    },
  };

  if (limit !== undefined && limit !== null) {
    queryOptions.take = limit;
  }

  if (offset !== undefined && offset !== null) {
    queryOptions.skip = offset;
  }

  return prisma.county.findMany(queryOptions);
};

const count = async ({ countryId, stateId, search } = {}) => {
  const where = {};

  if (countryId !== undefined && countryId !== null) {
    where.countryId = BigInt(countryId);
  }

  if (stateId !== undefined && stateId !== null) {
    where.stateId = BigInt(stateId);
  }

  if (search && search.trim()) {
    where.name = {
      contains: search.trim(),
      mode: "insensitive",
    };
  }

  return prisma.county.count({ where });
};

const findById = async (id) => {
  if (!id) {
    return null;
  }

  const numId = Number(id);
  if (!Number.isInteger(numId) || numId <= 0) {
    return null;
  }

  return prisma.county.findUnique({
    where: {
      id: BigInt(numId),
    },
    select: {
      id: true,
      name: true,
      stateId: true,
      stateCode: true,
      countryId: true,
      countryCode: true,
      type: true,
      latitude: true,
      longitude: true,
    },
  });
};

module.exports = {
  findAll,
  count,
  findById,
};

