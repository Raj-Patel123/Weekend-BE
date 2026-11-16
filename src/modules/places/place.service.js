const cloudinary = require("../../config/cloudinary");
const placeRepository = require("./place.repository");
const countryRepository = require("../countries/country.repository");

const uploadImage = (file) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "weekend/places",
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }

        resolve(result);
      }
    );

    uploadStream.end(file.buffer);
  });
};

const formatPlace = (place) => {
  if (!place) return null;

  return {
    ...place,
    countryId: Number(place.countryId),
    country: place.country
      ? {
          id: Number(place.country.id),
          name: place.country.name,
          iso2: place.country.iso2,
          iso3: place.country.iso3,
          region_id:
            place.country.regionId !== null &&
            place.country.regionId !== undefined
              ? Number(place.country.regionId)
              : null,
          subregion_id:
            place.country.subregionId !== null &&
            place.country.subregionId !== undefined
              ? Number(place.country.subregionId)
              : null,
          phonecode: place.country.phonecode,
          currency: place.country.currency,
        }
      : undefined,
  };
};

const createPlace = async ({
  name,
  description,
  countryId,
  createdById,
  file,
}) => {
  if (!name || !name.trim()) {
    const error = new Error("Place name is required");
    error.statusCode = 400;
    throw error;
  }

  if (countryId === undefined || countryId === null || countryId === "") {
    const error = new Error("Country ID is required");
    error.statusCode = 400;
    throw error;
  }

  const parsedCountryId = Number(countryId);
  if (!Number.isInteger(parsedCountryId) || parsedCountryId <= 0) {
    const error = new Error("Country ID must be a valid positive integer");
    error.statusCode = 400;
    throw error;
  }

  if (!file) {
    const error = new Error("Place image is required");
    error.statusCode = 400;
    throw error;
  }

  const country = await countryRepository.findById(parsedCountryId);

  if (!country) {
    const error = new Error("Country not found");
    error.statusCode = 404;
    throw error;
  }

  let uploadResult;

  try {
    uploadResult = await uploadImage(file);

    const place = await placeRepository.create({
      name: name.trim(),
      description: description?.trim() || null,
      imageUrl: uploadResult.secure_url,
      imagePublicId: uploadResult.public_id,
      countryId: BigInt(parsedCountryId),
      createdById,
    });

    return formatPlace(place);
  } catch (error) {
    if (uploadResult?.public_id) {
      try {
        await cloudinary.uploader.destroy(uploadResult.public_id);
      } catch (cleanupError) {
        console.error(
          "Cloudinary cleanup failed:",
          cleanupError.message
        );
      }
    }

    throw error;
  }
};

const getPlaces = async ({ countryId } = {}) => {
  let parsedCountryId;

  if (countryId !== undefined && countryId !== null && countryId !== "") {
    parsedCountryId = Number(countryId);
    if (!Number.isInteger(parsedCountryId) || parsedCountryId <= 0) {
      const error = new Error("Country ID must be a valid positive integer");
      error.statusCode = 400;
      throw error;
    }

    const country = await countryRepository.findById(parsedCountryId);

    if (!country) {
      const error = new Error("Country not found");
      error.statusCode = 404;
      throw error;
    }
  }

  const places = await placeRepository.findAll({
    countryId: parsedCountryId ? BigInt(parsedCountryId) : undefined,
  });

  return places.map(formatPlace);
};

const getPlaceById = async (id) => {
  const place = await placeRepository.findById(id);

  if (!place) {
    const error = new Error("Place not found");
    error.statusCode = 404;
    throw error;
  }

  return formatPlace(place);
};

module.exports = {
  createPlace,
  getPlaces,
  getPlaceById,
};
