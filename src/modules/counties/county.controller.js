const countyService = require("./county.service");
const { sendResponse, sendItemResponse } = require("../../utils/response");

const getCounties = async (req, res) => {
  try {
    const {
      country_id,
      countryId,
      state_id,
      stateId,
      name,
      search,
      limit,
      offset,
    } = req.query;

    const { counties, total } = await countyService.getCounties({
      country_id,
      countryId,
      state_id,
      stateId,
      name,
      search,
      limit,
      offset,
    });

    return sendResponse(res, {
      message: "Counties fetched successfully",
      data: counties,
      limit: limit !== undefined && limit !== "" ? Number(limit) : null,
      offset: offset !== undefined && offset !== "" ? Number(offset) : null,
      total,
    });
  } catch (error) {
    console.error("Get counties failed:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to get counties",
    });
  }
};

const getCountyById = async (req, res) => {
  try {
    const county = await countyService.getCountyById(req.params.id);

    return sendItemResponse(res, {
      message: "County fetched successfully",
      data: county,
    });
  } catch (error) {
    console.error("Get county failed:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to get county",
    });
  }
};

module.exports = {
  getCounties,
  getCountyById,
};

