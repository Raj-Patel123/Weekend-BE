const userRepository = require("./user.repository");

const formatUser = (user) => {
  if (!user) return null;

  const availableRoles =
    user.role === "HOST"
      ? ["GUEST", "HOST"]
      : user.role === "ADMIN"
      ? ["ADMIN"]
      : ["GUEST"];

  return {
    ...user,
    availableRoles,
  };
};

const getUserByFirebaseUid = async (firebaseUid) => {
  const user = await userRepository.findByFirebaseUid(firebaseUid);
  return formatUser(user);
};

const getUserByEmail = async (email) => {
  const user = await userRepository.findByEmail(email);
  return formatUser(user);
};

const getUserById = async (id) => {
  const user = await userRepository.findById(id);
  return formatUser(user);
};

const createUser = async ({ firebaseUid, name, email }) => {
  const user = await userRepository.createUser({
    firebaseUid,
    name: name || null,
    email,
  });
  return formatUser(user);
};

const updateUserRole = async (id, role) => {
  const user = await userRepository.updateRole(id, role);
  return formatUser(user);
};

module.exports = {
  getUserByFirebaseUid,
  getUserByEmail,
  getUserById,
  createUser,
  updateUserRole,
  formatUser,
};