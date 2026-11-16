const hostApplicationService = require("./host-application.service");
const { sendResponse, sendItemResponse } = require("../../utils/response");

const apply = async (req, res) => {
  try {
    const application = await hostApplicationService.applyToBecomeHost({
      user: req.user,
      ...req.body,
    });

    return res.status(201).json({
      success: true,
      message: "Host application submitted successfully",
      data: application,
    });
  } catch (error) {
    console.error("Apply to become host failed:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to submit host application",
    });
  }
};

const getMyStatus = async (req, res) => {
  try {
    const application = await hostApplicationService.getMyApplicationStatus(
      req.user.id
    );

    return sendItemResponse(res, {
      message: application
        ? "Host application status fetched successfully"
        : "No host application found",
      data: application,
    });
  } catch (error) {
    console.error("Get host application status failed:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to fetch application status",
    });
  }
};

const getApplications = async (req, res) => {
  try {
    const { status, limit, offset } = req.query;

    const { applications, total } =
      await hostApplicationService.getAllApplications({
        status,
        limit,
        offset,
      });

    return sendResponse(res, {
      message: "Host applications fetched successfully",
      data: applications,
      limit: limit !== undefined && limit !== "" ? Number(limit) : null,
      offset: offset !== undefined && offset !== "" ? Number(offset) : null,
      total,
    });
  } catch (error) {
    console.error("Get host applications failed:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to fetch host applications",
    });
  }
};

const getApplicationById = async (req, res) => {
  try {
    const application = await hostApplicationService.getApplicationById(
      req.params.id
    );

    return sendItemResponse(res, {
      message: "Host application fetched successfully",
      data: application,
    });
  } catch (error) {
    console.error("Get host application by id failed:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to fetch host application",
    });
  }
};

const approve = async (req, res) => {
  try {
    const application = await hostApplicationService.approveApplication(
      req.params.id,
      req.user.id
    );

    return res.status(200).json({
      success: true,
      message:
        "Host application approved successfully. User is now granted Host access.",
      data: application,
    });
  } catch (error) {
    console.error("Approve host application failed:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to approve host application",
    });
  }
};

const reject = async (req, res) => {
  try {
    const reason =
      req.body.reason ||
      req.body.rejectionReason ||
      req.body.rejection_reason ||
      null;

    const application = await hostApplicationService.rejectApplication(
      req.params.id,
      req.user.id,
      reason
    );

    return res.status(200).json({
      success: true,
      message: "Host application rejected",
      data: application,
    });
  } catch (error) {
    console.error("Reject host application failed:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to reject host application",
    });
  }
};

module.exports = {
  apply,
  getMyStatus,
  getApplications,
  getApplicationById,
  approve,
  reject,
};

