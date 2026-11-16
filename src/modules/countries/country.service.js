const countryRepository = require("./country.repository");

const parsePaginationParam = (value, name) => {
  if (value === undefined || value === null || value === "") {
    return undefined;
  }

  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 0) {
    const error = new Error(`${name} must be a non-negative integer`);
    error.statusCode = 400;
    throw error;
  }

  return parsed;
};

const getCountries = async ({
  region_id,
  regionId,
  subregion_id,
  subregionId,
  name,
  search,
  limit,
  offset,
} = {}) => {
  const regionField =
    regionId !== undefined && regionId !== "" ? "regionId" : "region_id";
  const rawRegionId =
    regionId !== undefined && regionId !== "" ? regionId : region_id;
  let parsedRegionId;

  if (rawRegionId !== undefined && rawRegionId !== null && rawRegionId !== "") {
    const num = Number(rawRegionId);
    if (!Number.isInteger(num) || num <= 0) {
      const error = new Error(`${regionField} must be a valid positive integer`);
      error.statusCode = 400;
      throw error;
    }
    parsedRegionId = num;
  }

  const subregionField =
    subregionId !== undefined && subregionId !== ""
      ? "subregionId"
      : "subregion_id";
  const rawSubregionId =
    subregionId !== undefined && subregionId !== ""
      ? subregionId
      : subregion_id;
  let parsedSubregionId;

  if (
    rawSubregionId !== undefined &&
    rawSubregionId !== null &&
    rawSubregionId !== ""
  ) {
    const num = Number(rawSubregionId);
    if (!Number.isInteger(num) || num <= 0) {
      const error = new Error(
        `${subregionField} must be a valid positive integer`
      );
      error.statusCode = 400;
      throw error;
    }
    parsedSubregionId = num;
  }

  const searchTerm = (name || search || "").trim();
  const parsedLimit = parsePaginationParam(limit, "Limit");
  const parsedOffset = parsePaginationParam(offset, "Offset");

  const [countries, total] = await Promise.all([
    countryRepository.findAll({
      regionId: parsedRegionId,
      subregionId: parsedSubregionId,
      search: searchTerm,
      limit: parsedLimit,
      offset: parsedOffset,
    }),
    countryRepository.count({
      regionId: parsedRegionId,
      subregionId: parsedSubregionId,
      search: searchTerm,
    }),
  ]);

  const formattedCountries = countries.map((country) => ({
    id: Number(country.id),
    name: country.name,
    iso2: country.iso2,
    iso3: country.iso3,
    region_id:
      country.regionId !== null && country.regionId !== undefined
        ? Number(country.regionId)
        : null,
    subregion_id:
      country.subregionId !== null && country.subregionId !== undefined
        ? Number(country.subregionId)
        : null,
    phonecode: country.phonecode,
    currency: country.currency,
  }));

  return {
    countries: formattedCountries,
    total,
  };
};

const getCountryById = async (id) => {
  const numId = Number(id);
  if (!Number.isInteger(numId) || numId <= 0) {
    const error = new Error("Invalid country ID");
    error.statusCode = 400;
    throw error;
  }

  const country = await countryRepository.findById(numId);

  if (!country) {
    const error = new Error("Country not found");
    error.statusCode = 404;
    throw error;
  }

  return {
    id: Number(country.id),
    name: country.name,
    iso2: country.iso2,
    iso3: country.iso3,
    region_id:
      country.regionId !== null && country.regionId !== undefined
        ? Number(country.regionId)
        : null,
    subregion_id:
      country.subregionId !== null && country.subregionId !== undefined
        ? Number(country.subregionId)
        : null,
    phonecode: country.phonecode,
    currency: country.currency,
  };
};

module.exports = {
  getCountries,
  getCountryById,
};
