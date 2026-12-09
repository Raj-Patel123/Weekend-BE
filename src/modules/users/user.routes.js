const express = require("express");
const authenticate = require("../../middlewares/auth.middleware");
const authorize = require("../../middlewares/role.middleware");
const userController = require("./user.controller");

const router = express.Router();

router.get("/me", authenticate, userController.getMe);

router.patch(
  "/:id/host-status",
  authenticate,
  authorize("ADMIN"),
  userController.updateHostStatus
);

module.exports = router;
