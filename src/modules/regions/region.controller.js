const regionService = require("./region.service");
const { sendListResponse, sendItemResponse } = require("../../utils/response");

const getRegions = async (req, res) => {
  try {
    const { name, search } = req.query;

    const data = await regionService.getRegions({ name, search });

    return sendListResponse(res, {
      message: "Regions fetched successfully",
      data,
    });
  } catch (error) {
    console.error("Get regions failed:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to fetch regions",
    });
  }
};

const getRegionById = async (req, res) => {
  try {
    const data = await regionService.getRegionById(req.params.id);

    return sendItemResponse(res, {
      message: "Region fetched successfully",
      data,
    });
  } catch (error) {
    console.error("Get region by id failed:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to fetch region",
    });
  }
};

module.exports = {
  getRegions,
  getRegionById,
};
