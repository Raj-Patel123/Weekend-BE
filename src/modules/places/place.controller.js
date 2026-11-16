const placeService = require("./place.service");
const {
  sendListResponse,
  sendItemResponse,
} = require("../../utils/response");

const getPlaces = async (req, res) => {
  try {
    const { countryId } = req.query;

    const places = await placeService.getPlaces({
      countryId,
    });

    return sendListResponse(res, {
      message: "Places fetched successfully",
      data: places,
    });
  } catch (error) {
    console.error("Get places failed:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to get places",
    });
  }
};

const getPlaceById = async (req, res) => {
  try {
    const place = await placeService.getPlaceById(
      req.params.id
    );

    return sendItemResponse(res, {
      message: "Place fetched successfully",
      data: place,
    });
  } catch (error) {
    console.error("Get place failed:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to get place",
    });
  }
};

const createPlace = async (req, res) => {
  try {
    const {
      name,
      description,
      countryId,
    } = req.body;

    const place = await placeService.createPlace({
      name,
      description,
      countryId,
      createdById: req.user.id,
      file: req.file,
    });

    return res.status(201).json({
      success: true,
      message: "Place created successfully",
      place,
    });
  } catch (error) {
    console.error("Create place failed:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to create place",
    });
  }
};

module.exports = {
  getPlaces,
  getPlaceById,
  createPlace,
};