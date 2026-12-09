const prisma = require("../../config/prisma");

const applicationInclude = {
  user: {
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      isHostActive: true,
    },
  },
  region: {
    select: {
      id: true,
      name: true,
    },
  },
  subregion: {
    select: {
      id: true,
      name: true,
    },
  },
  country: {
    select: {
      id: true,
      name: true,
      iso2: true,
      iso3: true,
    },
  },
  state: {
    select: {
      id: true,
      name: true,
      iso2: true,
    },
  },
  county: {
    select: {
      id: true,
      name: true,
      type: true,
    },
  },
};

const create = async (data) => {
  return prisma.hostApplication.create({
    data,
    include: applicationInclude,
  });
};

const findById = async (id) => {
  return prisma.hostApplication.findUnique({
    where: {
      id,
    },
    include: applicationInclude,
  });
};

const findPendingByUserId = async (userId) => {
  return prisma.hostApplication.findFirst({
    where: {
      userId,
      status: "PENDING",
    },
    include: applicationInclude,
  });
};

const findLatestByUserId = async (userId) => {
  return prisma.hostApplication.findFirst({
    where: {
      userId,
    },
    orderBy: {
      createdAt: "desc",
    },
    include: applicationInclude,
  });
};

const findAll = async ({ status, limit, offset } = {}) => {
  const where = {};

  if (status) {
    where.status = status;
  }

  const queryOptions = {
    where,
    include: applicationInclude,
    orderBy: {
      createdAt: "desc",
    },
  };

  if (limit !== undefined && limit !== null) {
    queryOptions.take = limit;
  }

  if (offset !== undefined && offset !== null) {
    queryOptions.skip = offset;
  }

  return prisma.hostApplication.findMany(queryOptions);
};

const count = async ({ status } = {}) => {
  const where = {};

  if (status) {
    where.status = status;
  }

  return prisma.hostApplication.count({ where });
};

const updateStatus = async (id, { status, rejectionReason, reviewedById }) => {
  return prisma.hostApplication.update({
    where: {
      id,
    },
    data: {
      status,
      rejectionReason: rejectionReason || null,
      reviewedById: reviewedById || null,
    },
    include: applicationInclude,
  });
};

module.exports = {
  create,
  findById,
  findPendingByUserId,
  findLatestByUserId,
  findAll,
  count,
  updateStatus,
};

