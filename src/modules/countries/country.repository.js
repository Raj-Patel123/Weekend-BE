const prisma = require("../../config/prisma");

const findAll = async ({
  regionId,
  subregionId,
  search,
  limit,
  offset,
} = {}) => {
  const where = {};

  if (regionId !== undefined && regionId !== null) {
    where.regionId = BigInt(regionId);
  }

  if (subregionId !== undefined && subregionId !== null) {
    where.subregionId = BigInt(subregionId);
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
      iso2: true,
      iso3: true,
      regionId: true,
      subregionId: true,
      phonecode: true,
      currency: true,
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

  return prisma.country.findMany(queryOptions);
};

const count = async ({ regionId, subregionId, search } = {}) => {
  const where = {};

  if (regionId !== undefined && regionId !== null) {
    where.regionId = BigInt(regionId);
  }

  if (subregionId !== undefined && subregionId !== null) {
    where.subregionId = BigInt(subregionId);
  }

  if (search && search.trim()) {
    where.name = {
      contains: search.trim(),
      mode: "insensitive",
    };
  }

  return prisma.country.count({ where });
};

const findById = async (id) => {
  if (!id) {
    return null;
  }

  const numId = Number(id);
  if (!Number.isInteger(numId) || numId <= 0) {
    return null;
  }

  return prisma.country.findUnique({
    where: {
      id: BigInt(numId),
    },
    select: {
      id: true,
      name: true,
      iso2: true,
      iso3: true,
      regionId: true,
      subregionId: true,
      phonecode: true,
      currency: true,
    },
  });
};

module.exports = {
  findAll,
  count,
  findById,
  findAllCountriesData: findAll,
  countCountriesData: count,
};
