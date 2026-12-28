
const mongoose = require("mongoose");
const CodingQuestion = require("../models/codingQuestion.model");

// Get all coding questions
const getAllCodingQuestions = async (req, res) => {
  try {
    const { difficulty, topic, search } = req.query;

    const filter = {};

    // Filter by difficulty
    if (difficulty) {
      filter.difficulty = difficulty;
    }

    // Filter by topic
    if (topic) {
      filter.topics = { $regex: topic, $options: "i" };
    }

    // Search by question title
    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }

    const questions = await CodingQuestion.find(filter)
      .select("-testCases")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: questions.length,
      questions,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch coding questions",
      error: error.message,
    });
  }
};

// Get a single coding question by ID
const getCodingQuestionById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid question ID",
      });
    }

    const question = await CodingQuestion.findById(id)
      .select("-testCases");

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Coding question not found",
      });
    }

    return res.status(200).json({
      success: true,
      question,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch coding question",
      error: error.message,
    });
  }
};

module.exports = {
  getAllCodingQuestions,
  getCodingQuestionById,
};
