const { auth } = require("../../config/firebase");
const userService = require("../users/user.service");

const registerUser = async ({ firebaseUser, name }) => {
  const firebaseUid = firebaseUser.uid;
  const email = firebaseUser.email;

  if (!email) {
    const error = new Error("Firebase account does not contain an email address");
    error.statusCode = 400;
    throw error;
  }

  const existingUserByFirebaseUid =
    await userService.getUserByFirebaseUid(firebaseUid);

  if (existingUserByFirebaseUid) {
    const error = new Error(
      "User is already registered with Weekend. Please login."
    );
    error.statusCode = 409;
    throw error;
  }

  const existingUserByEmail = await userService.getUserByEmail(email);

  if (existingUserByEmail) {
    const error = new Error(
      "An account with this email already exists. Please login."
    );
    error.statusCode = 409;
    throw error;
  }

  const provider = firebaseUser.firebase?.sign_in_provider;

  if (provider === "password" && !firebaseUser.email_verified) {
    const error = new Error(
      "Please verify your email before completing registration."
    );
    error.statusCode = 403;
    throw error;
  }

  const finalName =
    provider === "google.com"
      ? firebaseUser.name || name || null
      : name || firebaseUser.name || null;

  if (!finalName) {
    const error = new Error("Name is required");
    error.statusCode = 400;
    throw error;
  }

  const user = await userService.createUser({
    firebaseUid,
    name: finalName,
    email,
  });

  return user;
};

const loginUser = async (firebaseUser) => {
  const user = await userService.getUserByFirebaseUid(firebaseUser.uid);

  if (!user) {
    const error = new Error(
      "User is not registered with Weekend. Please register first."
    );
    error.statusCode = 403;
    throw error;
  }

  if (
    firebaseUser.firebase?.sign_in_provider === "password" &&
    !firebaseUser.email_verified
  ) {
    const error = new Error(
      "Please verify your email before logging in."
    );
    error.statusCode = 403;
    throw error;
  }

  return user;
};

const getCurrentUser = async (firebaseUid) => {
  return userService.getUserByFirebaseUid(firebaseUid);
};

const logoutUser = async (firebaseUid) => {
  await auth.revokeRefreshTokens(firebaseUid);

  return {
    success: true,
    message: "User sessions revoked successfully",
  };
};

module.exports = {
  registerUser,
  loginUser,
  getCurrentUser,
  logoutUser,
};