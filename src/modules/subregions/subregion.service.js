const subregionRepository = require("./subregion.repository");

const getSubregions = async ({ region_id, regionId, name, search } = {}) => {
  const rawRegionId = region_id !== undefined && region_id !== "" ? region_id : regionId;
  let parsedRegionId;

  if (rawRegionId !== undefined && rawRegionId !== null && rawRegionId !== "") {
    const num = Number(rawRegionId);
    if (!Number.isInteger(num) || num <= 0) {
      const error = new Error("region_id must be a valid positive integer");
      error.statusCode = 400;
      throw error;
    }
    parsedRegionId = num;
  }

  const searchTerm = (name || search || "").trim();

  const subregions = await subregionRepository.findAll({
    regionId: parsedRegionId,
    search: searchTerm,
  });

  return subregions.map((subregion) => ({
    id: Number(subregion.id),
    name: subregion.name,
    region_id: Number(subregion.regionId),
  }));
};

const getSubregionById = async (id) => {
  const parsedId = Number(id);

  if (!Number.isInteger(parsedId) || parsedId <= 0) {
    const error = new Error("Invalid subregion ID");
    error.statusCode = 400;
    throw error;
  }

  const subregion = await subregionRepository.findById(parsedId);

  if (!subregion) {
    const error = new Error("Subregion not found");
    error.statusCode = 404;
    throw error;
  }

  return {
    id: Number(subregion.id),
    name: subregion.name,
    region_id: Number(subregion.regionId),
  };
};

module.exports = {
  getSubregions,
  getSubregionById,
};
