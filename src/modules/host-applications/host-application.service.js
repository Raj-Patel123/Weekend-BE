const hostApplicationRepository = require("./host-application.repository");
const userService = require("../users/user.service");
const regionRepository = require("../regions/region.repository");
const subregionRepository = require("../subregions/subregion.repository");
const countryRepository = require("../countries/country.repository");
const stateRepository = require("../states/state.repository");
const countyRepository = require("../counties/county.repository");

const parsePositiveInteger = (value, fieldName, { required = true } = {}) => {
  if (value === undefined || value === null || value === "") {
    if (!required) {
      return null;
    }
    const error = new Error(`${fieldName} is required`);
    error.statusCode = 400;
    throw error;
  }

  const num = Number(value);
  if (!Number.isInteger(num) || num <= 0) {
    const error = new Error(`${fieldName} must be a valid positive integer`);
    error.statusCode = 400;
    throw error;
  }

  return num;
};

const formatApplication = (app) => {
  if (!app) return null;

  return {
    ...app,
    regionId: Number(app.regionId),
    subregionId: Number(app.subregionId),
    countryId: Number(app.countryId),
    stateId:
      app.stateId !== null && app.stateId !== undefined
        ? Number(app.stateId)
        : null,
    countyId:
      app.countyId !== null && app.countyId !== undefined
        ? Number(app.countyId)
        : null,
    user: app.user ? userService.formatUser(app.user) : undefined,
    region: app.region
      ? { id: Number(app.region.id), name: app.region.name }
      : undefined,
    subregion: app.subregion
      ? { id: Number(app.subregion.id), name: app.subregion.name }
      : undefined,
    country: app.country
      ? {
          id: Number(app.country.id),
          name: app.country.name,
          iso2: app.country.iso2,
          iso3: app.country.iso3,
        }
      : undefined,
    state: app.state
      ? {
          id: Number(app.state.id),
          name: app.state.name,
          iso2: app.state.iso2,
        }
      : null,
    county: app.county
      ? {
          id: Number(app.county.id),
          name: app.county.name,
          type: app.county.type,
        }
      : null,
  };
};

const applyToBecomeHost = async ({
  user,
  fullLegalName,
  full_legal_name,
  dateOfBirth,
  date_of_birth,
  regionId,
  region_id,
  region,
  subregionId,
  subregion_id,
  subregion,
  countryId,
  country_id,
  country,
  stateId,
  state_id,
  state,
  countyId,
  county_id,
  county,
  phoneNumber,
  phone_number,
  phone,
  hostingPurpose,
  hosting_purpose,
  relationshipWithProperty,
  relationship_with_property,
}) => {
  if (!user) {
    const error = new Error("User authentication required");
    error.statusCode = 401;
    throw error;
  }

  if (user.role === "HOST") {
    const error = new Error("You are already registered as a Host");
    error.statusCode = 400;
    throw error;
  }

  if (user.role === "ADMIN") {
    const error = new Error("Administrators cannot apply to become a Host");
    error.statusCode = 400;
    throw error;
  }

  const existingPending = await hostApplicationRepository.findPendingByUserId(
    user.id
  );
  if (existingPending) {
    const error = new Error(
      "You already have a host application pending review"
    );
    error.statusCode = 409;
    throw error;
  }

  const resolvedName = (fullLegalName || full_legal_name || "").trim();
  if (!resolvedName) {
    const error = new Error("Full legal name is required");
    error.statusCode = 400;
    throw error;
  }

  const rawDob = dateOfBirth || date_of_birth;
  if (!rawDob) {
    const error = new Error("Date of birth is required");
    error.statusCode = 400;
    throw error;
  }

  const parsedDob = new Date(rawDob);
  if (isNaN(parsedDob.getTime())) {
    const error = new Error("Date of birth must be a valid date (YYYY-MM-DD)");
    error.statusCode = 400;
    throw error;
  }

  // Check 18+ years age requirement
  const now = new Date();
  const eighteenYearsAgo = new Date(
    now.getFullYear() - 18,
    now.getMonth(),
    now.getDate()
  );
  if (parsedDob > eighteenYearsAgo) {
    const error = new Error("You must be at least 18 years old to become a host");
    error.statusCode = 400;
    throw error;
  }

  const resolvedRegionId = parsePositiveInteger(
    regionId || region_id || region,
    "Region ID"
  );
  const regionRecord = await regionRepository.findById(resolvedRegionId);
  if (!regionRecord) {
    const error = new Error("Selected region not found");
    error.statusCode = 404;
    throw error;
  }

  const resolvedSubregionId = parsePositiveInteger(
    subregionId || subregion_id || subregion,
    "Subregion ID"
  );
  const subregionRecord = await subregionRepository.findById(
    resolvedSubregionId
  );
  if (!subregionRecord) {
    const error = new Error("Selected subregion not found");
    error.statusCode = 404;
    throw error;
  }

  const resolvedCountryId = parsePositiveInteger(
    countryId || country_id || country,
    "Country ID"
  );
  const countryRecord = await countryRepository.findById(resolvedCountryId);
  if (!countryRecord) {
    const error = new Error("Selected country not found");
    error.statusCode = 404;
    throw error;
  }

  const resolvedStateId = parsePositiveInteger(
    stateId || state_id || state,
    "State ID",
    { required: false }
  );
  if (resolvedStateId !== null) {
    const stateRecord = await stateRepository.findById(resolvedStateId);
    if (!stateRecord) {
      const error = new Error("Selected state not found");
      error.statusCode = 404;
      throw error;
    }
  }

  const resolvedCountyId = parsePositiveInteger(
    countyId || county_id || county,
    "County ID",
    { required: false }
  );
  if (resolvedCountyId !== null) {
    const countyRecord = await countyRepository.findById(resolvedCountyId);
    if (!countyRecord) {
      const error = new Error("Selected county not found");
      error.statusCode = 404;
      throw error;
    }
  }

  const resolvedPhone = (phoneNumber || phone_number || phone || "").trim();
  if (!resolvedPhone) {
    const error = new Error("Phone number is required");
    error.statusCode = 400;
    throw error;
  }

  const resolvedPurpose = (hostingPurpose || hosting_purpose || "").trim();
  if (!resolvedPurpose) {
    const error = new Error("Hosting purpose is required");
    error.statusCode = 400;
    throw error;
  }

  const resolvedRelationship = (
    relationshipWithProperty ||
    relationship_with_property ||
    ""
  ).trim();
  if (!resolvedRelationship) {
    const error = new Error("Relationship with property is required");
    error.statusCode = 400;
    throw error;
  }

  const application = await hostApplicationRepository.create({
    userId: user.id,
    fullLegalName: resolvedName,
    dateOfBirth: parsedDob,
    regionId: BigInt(resolvedRegionId),
    subregionId: BigInt(resolvedSubregionId),
    countryId: BigInt(resolvedCountryId),
    stateId: resolvedStateId !== null ? BigInt(resolvedStateId) : null,
    countyId: resolvedCountyId !== null ? BigInt(resolvedCountyId) : null,
    phoneNumber: resolvedPhone,
    hostingPurpose: resolvedPurpose,
    relationshipWithProperty: resolvedRelationship,
    status: "PENDING",
  });

  return formatApplication(application);
};

const getMyApplicationStatus = async (userId) => {
  const application = await hostApplicationRepository.findLatestByUserId(userId);
  return formatApplication(application);
};

const getAllApplications = async ({ status, limit, offset } = {}) => {
  let parsedLimit;
  let parsedOffset;

  if (limit !== undefined && limit !== null && limit !== "") {
    const num = Number(limit);
    if (!Number.isInteger(num) || num < 0) {
      const error = new Error("Limit must be a non-negative integer");
      error.statusCode = 400;
      throw error;
    }
    parsedLimit = num;
  }

  if (offset !== undefined && offset !== null && offset !== "") {
    const num = Number(offset);
    if (!Number.isInteger(num) || num < 0) {
      const error = new Error("Offset must be a non-negative integer");
      error.statusCode = 400;
      throw error;
    }
    parsedOffset = num;
  }

  const [applications, total] = await Promise.all([
    hostApplicationRepository.findAll({
      status,
      limit: parsedLimit,
      offset: parsedOffset,
    }),
    hostApplicationRepository.count({ status }),
  ]);

  return {
    applications: applications.map(formatApplication),
    total,
  };
};

const getApplicationById = async (id) => {
  const application = await hostApplicationRepository.findById(id);
  if (!application) {
    const error = new Error("Host application not found");
    error.statusCode = 404;
    throw error;
  }
  return formatApplication(application);
};

const approveApplication = async (applicationId, reviewerId) => {
  const application = await hostApplicationRepository.findById(applicationId);
  if (!application) {
    const error = new Error("Host application not found");
    error.statusCode = 404;
    throw error;
  }

  if (application.status !== "PENDING") {
    const error = new Error(
      `Cannot approve application because it is already ${application.status}`
    );
    error.statusCode = 400;
    throw error;
  }

  const updatedApp = await hostApplicationRepository.updateStatus(applicationId, {
    status: "APPROVED",
    reviewedById: reviewerId,
  });

  // Promote user to HOST role so they have both HOST and GUEST capabilities
  await userService.updateUserRole(application.userId, "HOST");

  return formatApplication(updatedApp);
};

const rejectApplication = async (applicationId, reviewerId, reason) => {
  const application = await hostApplicationRepository.findById(applicationId);
  if (!application) {
    const error = new Error("Host application not found");
    error.statusCode = 404;
    throw error;
  }

  if (application.status !== "PENDING") {
    const error = new Error(
      `Cannot reject application because it is already ${application.status}`
    );
    error.statusCode = 400;
    throw error;
  }

  const updatedApp = await hostApplicationRepository.updateStatus(applicationId, {
    status: "REJECTED",
    rejectionReason: reason || null,
    reviewedById: reviewerId,
  });

  return formatApplication(updatedApp);
};

module.exports = {
  applyToBecomeHost,
  getMyApplicationStatus,
  getAllApplications,
  getApplicationById,
  approveApplication,
  rejectApplication,
};

