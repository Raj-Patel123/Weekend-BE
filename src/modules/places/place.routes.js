const express = require("express");

const authenticate = require("../../middlewares/auth.middleware");
const authorize = require("../../middlewares/role.middleware");
const upload = require("../../middlewares/upload.middleware");

const placeController = require("./place.controller");

const router = express.Router();

router.get("/", placeController.getPlaces);

router.get("/:id", placeController.getPlaceById);

router.post(
  "/",
  authenticate,
  authorize("HOST", "ADMIN"),
  upload.single("image"),
  placeController.createPlace
);

module.exports = router;