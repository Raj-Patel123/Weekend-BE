const userRepository = require("./user.repository");

const formatUser = (user) => {
  if (!user) return null;

  const availableRoles =
    user.role === "HOST"
      ? user.isHostActive
        ? ["GUEST", "HOST"]
        : ["GUEST"]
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

const updateHostStatus = async (id, isHostActive) => {
  if (typeof isHostActive !== "boolean") {
    const error = new Error("isHostActive must be a boolean (true or false)");
    error.statusCode = 400;
    throw error;
  }

  const existingUser = await userRepository.findById(id);

  if (!existingUser) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  if (existingUser.role !== "HOST") {
    const error = new Error(
      "Only users with HOST role can have their host authorization activated or deactivated"
    );
    error.statusCode = 400;
    throw error;
  }

  const updatedUser = await userRepository.updateHostStatus(id, isHostActive);
  return formatUser(updatedUser);
};

module.exports = {
  getUserByFirebaseUid,
  getUserByEmail,
  getUserById,
  createUser,
  updateUserRole,
  updateHostStatus,
  formatUser,
};