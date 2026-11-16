const countryService = require("./country.service");
const { sendResponse, sendItemResponse } = require("../../utils/response");

const getCountries = async (req, res) => {
  try {
    const {
      region_id,
      regionId,
      subregion_id,
      subregionId,
      name,
      search,
      limit,
      offset,
    } = req.query;

    const { countries, total } = await countryService.getCountries({
      region_id,
      regionId,
      subregion_id,
      subregionId,
      name,
      search,
      limit,
      offset,
    });

    return sendResponse(res, {
      message: "Countries fetched successfully",
      data: countries,
      limit: limit !== undefined && limit !== "" ? Number(limit) : null,
      offset: offset !== undefined && offset !== "" ? Number(offset) : null,
      total,
    });
  } catch (error) {
    console.error("Get countries failed:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to get countries",
    });
  }
};

const getCountryById = async (req, res) => {
  try {
    const country = await countryService.getCountryById(req.params.id);

    return sendItemResponse(res, {
      message: "Country fetched successfully",
      data: country,
    });
  } catch (error) {
    console.error("Get country failed:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to get country",
    });
  }
};

module.exports = {
  getCountries,
  getCountryById,
};
