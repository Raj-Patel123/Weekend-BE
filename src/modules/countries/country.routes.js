const express = require("express");
const countryController = require("./country.controller");

const router = express.Router();

router.get("/", countryController.getCountries);
router.get("/:id", countryController.getCountryById);

module.exports = router;
