const prisma = require("../../config/prisma");

const findByFirebaseUid = async (firebaseUid) => {
  return prisma.user.findUnique({
    where: {
      firebaseUid,
    },
  });
};

const findByEmail = async (email) => {
  return prisma.user.findUnique({
    where: {
      email,
    },
  });
};

const createUser = async (data) => {
  return prisma.user.create({
    data,
  });
};

const updateUser = async (firebaseUid, data) => {
  return prisma.user.update({
    where: {
      firebaseUid,
    },
    data,
  });
};

const findById = async (id) => {
  return prisma.user.findUnique({
    where: {
      id,
    },
  });
};

const updateRole = async (id, role) => {
  return prisma.user.update({
    where: {
      id,
    },
    data: {
      role,
    },
  });
};

module.exports = {
  findById,
  findByFirebaseUid,
  findByEmail,
  createUser,
  updateUser,
  updateRole,
};