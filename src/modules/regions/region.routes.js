const express = require("express");
const authenticate = require("../../middlewares/auth.middleware");
const regionController = require("./region.controller");

const router = express.Router();

router.get("/", authenticate, regionController.getRegions);

module.exports = router;
