const userService = require("./user.service");
const { sendItemResponse } = require("../../utils/response");

const getMe = (req, res) => {
  return sendItemResponse(res, {
    message: "User fetched successfully",
    data: req.user,
  });
};

const updateHostStatus = async (req, res) => {
  try {
    let { isHostActive } = req.body || {};

    if (isHostActive === undefined && typeof req.body?.status === "string") {
      const normalized = req.body.status.trim().toUpperCase();
      if (normalized === "ACTIVE") isHostActive = true;
      else if (normalized === "INACTIVE") isHostActive = false;
    }

    const user = await userService.updateHostStatus(
      req.params.id,
      isHostActive
    );

    return sendItemResponse(res, {
      message: isHostActive
        ? "Host authorization activated successfully"
        : "Host authorization deactivated successfully",
      data: user,
    });
  } catch (error) {
    console.error("Update host status failed:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to update host status",
    });
  }
};

module.exports = {
  getMe,
  updateHostStatus,
};
