const stateService = require("./state.service");
const { sendResponse, sendItemResponse } = require("../../utils/response");

const getStates = async (req, res) => {
  try {
    const {
      country_id,
      countryId,
      name,
      search,
      limit,
      offset,
    } = req.query;

    const { states, total } = await stateService.getStates({
      country_id,
      countryId,
      name,
      search,
      limit,
      offset,
    });

    return sendResponse(res, {
      message: "States fetched successfully",
      data: states,
      limit: limit !== undefined && limit !== "" ? Number(limit) : null,
      offset: offset !== undefined && offset !== "" ? Number(offset) : null,
      total,
    });
  } catch (error) {
    console.error("Get states failed:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to get states",
    });
  }
};

const getStateById = async (req, res) => {
  try {
    const state = await stateService.getStateById(req.params.id);

    return sendItemResponse(res, {
      message: "State fetched successfully",
      data: state,
    });
  } catch (error) {
    console.error("Get state failed:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to get state",
    });
  }
};

module.exports = {
  getStates,
  getStateById,
};

