const authService = require("./auth.service");
const { sendItemResponse } = require("../../utils/response");

const register = async (req, res) => {
  try {
    const { name } = req.body;

    const user = await authService.registerUser({
      firebaseUser: req.firebaseUser,
      name,
    });

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      user,
    });
  } catch (error) {
    console.error("Registration failed:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Registration failed",
    });
  }
};

const login = async (req, res) => {
  try {
    const user = await authService.loginUser(req.firebaseUser);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      user,
    });
  } catch (error) {
    console.error("Login failed:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Login failed",
    });
  }
};

const getMe = async (req, res) => {
  try {
    const user = await authService.getCurrentUser(req.firebaseUser.uid);

    return sendItemResponse(res, {
      message: "User fetched successfully",
      data: user,
    });
  } catch (error) {
    console.error("Get current user failed:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to get current user",
    });
  }
};

const logout = async (req, res) => {
  try {
    const result = await authService.logoutUser(req.firebaseUser.uid);

    return res.status(200).json(result);
  } catch (error) {
    console.error("Logout failed:", error);

    return res.status(500).json({
      success: false,
      message: "Logout failed",
    });
  }
};

module.exports = {
  register,
  login,
  getMe,
  logout,
};