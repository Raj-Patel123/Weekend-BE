const stateRepository = require("./state.repository");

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

const getStates = async ({
  country_id,
  countryId,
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

  const searchTerm = (name || search || "").trim();
  const parsedLimit = parsePaginationParam(limit, "Limit");
  const parsedOffset = parsePaginationParam(offset, "Offset");

  const [states, total] = await Promise.all([
    stateRepository.findAll({
      countryId: parsedCountryId,
      search: searchTerm,
      limit: parsedLimit,
      offset: parsedOffset,
    }),
    stateRepository.count({
      countryId: parsedCountryId,
      search: searchTerm,
    }),
  ]);

  const formattedStates = states.map((state) => ({
    id: Number(state.id),
    name: state.name,
    country_id: Number(state.countryId),
    country_code: state.countryCode,
    state_code: state.iso2,
    type: state.type,
    latitude: state.latitude !== null ? Number(state.latitude) : null,
    longitude: state.longitude !== null ? Number(state.longitude) : null,
  }));

  return {
    states: formattedStates,
    total,
  };
};

const getStateById = async (id) => {
  const numId = Number(id);
  if (!Number.isInteger(numId) || numId <= 0) {
    const error = new Error("Invalid state ID");
    error.statusCode = 400;
    throw error;
  }

  const state = await stateRepository.findById(numId);

  if (!state) {
    const error = new Error("State not found");
    error.statusCode = 404;
    throw error;
  }

  return {
    id: Number(state.id),
    name: state.name,
    country_id: Number(state.countryId),
    country_code: state.countryCode,
    state_code: state.iso2,
    type: state.type,
    latitude: state.latitude !== null ? Number(state.latitude) : null,
    longitude: state.longitude !== null ? Number(state.longitude) : null,
  };
};

module.exports = {
  getStates,
  getStateById,
};

