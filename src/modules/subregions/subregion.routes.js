const express = require("express");
const authenticate = require("../../middlewares/auth.middleware");
const subregionController = require("./subregion.controller");

const router = express.Router();

router.get("/", authenticate, subregionController.getSubregions);

module.exports = router;
