const countyRepository = require("./county.repository");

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

const getCounties = async ({
  country_id,
  countryId,
  state_id,
  stateId,
  name,
  search,
  limit,
  offset,
} = {}) => {
  const countryField =
    country_id !== undefined && country_id !== "" ? "country_id" : "countryId";
  const rawCountryId =
    country_id !== undefined && country_id !== "" ? country_id : countryId;
  let parsedCountryId;

  if (
    rawCountryId !== undefined &&
    rawCountryId !== null &&
    rawCountryId !== ""
  ) {
    const num = Number(rawCountryId);
    if (!Number.isInteger(num) || num <= 0) {
      const error = new Error(`${countryField} must be a valid positive integer`);
      error.statusCode = 400;
      throw error;
    }
    parsedCountryId = num;
  }

  const stateField =
    state_id !== undefined && state_id !== "" ? "state_id" : "stateId";
  const rawStateId =
    state_id !== undefined && state_id !== "" ? state_id : stateId;
  let parsedStateId;

  if (rawStateId !== undefined && rawStateId !== null && rawStateId !== "") {
    const num = Number(rawStateId);
    if (!Number.isInteger(num) || num <= 0) {
      const error = new Error(`${stateField} must be a valid positive integer`);
      error.statusCode = 400;
      throw error;
    }
    parsedStateId = num;
  }

  const searchTerm = (name || search || "").trim();
  const parsedLimit = parsePaginationParam(limit, "Limit");
  const parsedOffset = parsePaginationParam(offset, "Offset");

  const [counties, total] = await Promise.all([
    countyRepository.findAll({
      countryId: parsedCountryId,
      stateId: parsedStateId,
      search: searchTerm,
      limit: parsedLimit,
      offset: parsedOffset,
    }),
    countyRepository.count({
      countryId: parsedCountryId,
      stateId: parsedStateId,
      search: searchTerm,
    }),
  ]);

  const formattedCounties = counties.map((county) => ({
    id: Number(county.id),
    name: county.name,
    state_id:
      county.stateId !== null && county.stateId !== undefined
        ? Number(county.stateId)
        : null,
    state_code: county.stateCode,
    country_id: Number(county.countryId),
    country_code: county.countryCode,
    type: county.type,
    latitude: county.latitude !== null ? Number(county.latitude) : null,
    longitude: county.longitude !== null ? Number(county.longitude) : null,
  }));

  return {
    counties: formattedCounties,
    total,
  };
};

const getCountyById = async (id) => {
  const numId = Number(id);
  if (!Number.isInteger(numId) || numId <= 0) {
    const error = new Error("Invalid county ID");
    error.statusCode = 400;
    throw error;
  }

  const county = await countyRepository.findById(numId);

  if (!county) {
    const error = new Error("County not found");
    error.statusCode = 404;
    throw error;
  }

  return {
    id: Number(county.id),
    name: county.name,
    state_id:
      county.stateId !== null && county.stateId !== undefined
        ? Number(county.stateId)
        : null,
    state_code: county.stateCode,
    country_id: Number(county.countryId),
    country_code: county.countryCode,
    type: county.type,
    latitude: county.latitude !== null ? Number(county.latitude) : null,
    longitude: county.longitude !== null ? Number(county.longitude) : null,
  };
};

module.exports = {
  getCounties,
  getCountyById,
};

