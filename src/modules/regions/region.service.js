const regionRepository = require("./region.repository");

const getRegions = async ({ name, search } = {}) => {
  const searchTerm = (name || search || "").trim();

  const regions = await regionRepository.findAll({ search: searchTerm });

  return regions.map((region) => ({
    id: Number(region.id),
    name: region.name,
  }));
};

const getRegionById = async (id) => {
  const parsedId = Number(id);

  if (!Number.isInteger(parsedId) || parsedId <= 0) {
    const error = new Error("Invalid region ID");
    error.statusCode = 400;
    throw error;
  }

  const region = await regionRepository.findById(parsedId);

  if (!region) {
    const error = new Error("Region not found");
    error.statusCode = 404;
    throw error;
  }

  return {
    id: Number(region.id),
    name: region.name,
  };
};

module.exports = {
  getRegions,
  getRegionById,
};
