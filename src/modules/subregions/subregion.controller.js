const subregionService = require("./subregion.service");
const { sendListResponse, sendItemResponse } = require("../../utils/response");

const getSubregions = async (req, res) => {
  try {
    const { region_id, regionId, name, search } = req.query;

    const data = await subregionService.getSubregions({
      region_id,
      regionId,
      name,
      search,
    });

    return sendListResponse(res, {
      message: "Subregions fetched successfully",
      data,
    });
  } catch (error) {
    console.error("Get subregions failed:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to fetch subregions",
    });
  }
};

const getSubregionById = async (req, res) => {
  try {
    const data = await subregionService.getSubregionById(req.params.id);

    return sendItemResponse(res, {
      message: "Subregion fetched successfully",
      data,
    });
  } catch (error) {
    console.error("Get subregion by id failed:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to fetch subregion",
    });
  }
};

module.exports = {
  getSubregions,
  getSubregionById,
};
