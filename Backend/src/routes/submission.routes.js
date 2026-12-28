
const express = require("express");
const router = express.Router();

const {
  createSubmission,
  getMySubmissions,
} = require("../controllers/submission.controller");

const { authUser } = require("../middlewares/auth.middleware.js");

// Save a submission
router.post("/", authUser, createSubmission);

// Get logged-in user's submissions
router.get("/my", authUser, getMySubmissions);

module.exports = router;
