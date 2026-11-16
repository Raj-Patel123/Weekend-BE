const express = require("express");
const authenticate = require("../../middlewares/auth.middleware");
const { verifyFirebaseToken } = require("../../middlewares/auth.middleware");
const authController = require("./auth.controller");

const router = express.Router();

router.post("/register", verifyFirebaseToken, authController.register);

router.post("/login", verifyFirebaseToken, authController.login);

router.get("/me", authenticate, authController.getMe);

router.post("/logout", authenticate, authController.logout);

module.exports = router;