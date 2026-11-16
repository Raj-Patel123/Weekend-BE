const express = require("express");
const stateController = require("./state.controller");

const router = express.Router();

router.get("/", stateController.getStates);
router.get("/:id", stateController.getStateById);

module.exports = router;

