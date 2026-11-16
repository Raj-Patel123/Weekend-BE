const express = require("express");
const authenticate = require("../../middlewares/auth.middleware");
const { sendItemResponse } = require("../../utils/response");

const router = express.Router();

router.get("/me", authenticate, (req, res) => {
  sendItemResponse(res, {
    message: "User fetched successfully",
    data: req.user,
  });
});

module.exports = router;