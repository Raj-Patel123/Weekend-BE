const express = require("express");
const authenticate = require("../../middlewares/auth.middleware");
const authorize = require("../../middlewares/role.middleware");
const hostApplicationController = require("./host-application.controller");

const router = express.Router();

// Applicant routes
router.post(
  "/",
  authenticate,
  authorize("GUEST"),
  hostApplicationController.apply
);

router.get(
  "/my-status",
  authenticate,
  hostApplicationController.getMyStatus
);

// Admin review routes
router.get(
  "/",
  authenticate,
  authorize("ADMIN"),
  hostApplicationController.getApplications
);

router.get(
  "/:id",
  authenticate,
  authorize("ADMIN"),
  hostApplicationController.getApplicationById
);

router.patch(
  "/:id/approve",
  authenticate,
  authorize("ADMIN"),
  hostApplicationController.approve
);

router.patch(
  "/:id/reject",
  authenticate,
  authorize("ADMIN"),
  hostApplicationController.reject
);

module.exports = router;

