const express = require("express");
const countyController = require("./county.controller");

const router = express.Router();

router.get("/", countyController.getCounties);
router.get("/:id", countyController.getCountyById);

module.exports = router;

