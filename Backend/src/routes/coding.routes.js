
const express = require("express");

const router = express.Router();

const {
  getAllCodingQuestions,
  getCodingQuestionById,
} = require("../controllers/coding.controller");

// GET all coding questions
router.get("/questions", getAllCodingQuestions);

// GET a single coding question
router.get("/questions/:id", getCodingQuestionById);

module.exports = router;
