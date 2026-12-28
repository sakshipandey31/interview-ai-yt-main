
const mongoose = require("mongoose");
const Submission = require("../models/submission.model");
const CodingQuestion = require("../models/codingQuestion.model");

// Save a coding submission
const createSubmission = async (req, res) => {
  try {
    const { questionId, code, language } = req.body;

    // Validate input
    if (!questionId || !code || !language) {
      return res.status(400).json({
        success: false,
        message: "Question ID, code and language are required",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(questionId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid question ID",
      });
    }

    const validLanguages = ["cpp", "java", "python", "javascript"];

    if (!validLanguages.includes(language)) {
      return res.status(400).json({
        success: false,
        message: "Invalid programming language",
      });
    }

    const question = await CodingQuestion.findById(questionId);

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Coding question not found",
      });
    }

    // Save submission
    const submission = await Submission.create({
      user: req.user.id,
      question: questionId,
      code,
      language,
      status: "Not Executed",
    });

    return res.status(201).json({
      success: true,
      message: "Submission saved successfully",
      submission,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to save submission",
      error: error.message,
    });
  }
};

// Get logged-in user's submissions
const getMySubmissions = async (req, res) => {
  try {
    const submissions = await Submission.find({
      user: req.user.id,
    })
      .populate("question", "title difficulty")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: submissions.length,
      submissions,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch submissions",
      error: error.message,
    });
  }
};

module.exports = {
  createSubmission,
  getMySubmissions,
};
