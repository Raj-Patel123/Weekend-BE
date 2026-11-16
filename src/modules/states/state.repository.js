const prisma = require("../../config/prisma");

const findAll = async ({
  countryId,
  search,
  limit,
  offset,
} = {}) => {
  const where = {};

  if (countryId !== undefined && countryId !== null) {
    where.countryId = BigInt(countryId);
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
      countryId: true,
      countryCode: true,
      iso2: true,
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

  return prisma.state.findMany(queryOptions);
};

const count = async ({ countryId, search } = {}) => {
  const where = {};

  if (countryId !== undefined && countryId !== null) {
    where.countryId = BigInt(countryId);
  }

  if (search && search.trim()) {
    where.name = {
      contains: search.trim(),
      mode: "insensitive",
    };
  }

  return prisma.state.count({ where });
};

const findById = async (id) => {
  if (!id) {
    return null;
  }

  const numId = Number(id);
  if (!Number.isInteger(numId) || numId <= 0) {
    return null;
  }

  return prisma.state.findUnique({
    where: {
      id: BigInt(numId),
    },
    select: {
      id: true,
      name: true,
      countryId: true,
      countryCode: true,
      iso2: true,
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

