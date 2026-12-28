
require("dotenv").config({ path: "../.env" });

const connectToDB = require("../src/config/database");
const CodingQuestion = require("../src/models/codingQuestion.model");

const codingQuestions = [
  {
    title: "Two Sum",
    description:
      "Given an array of integers nums and an integer target, return the indices of the two numbers that add up to target. You may assume that each input has exactly one solution, and you may not use the same element twice.",
    difficulty: "Easy",
    topics: ["Arrays", "Hashing"],
    examples: [
      {
        input: "nums = [2,7,11,15], target = 9",
        output: "[0,1]",
        explanation: "nums[0] + nums[1] = 2 + 7 = 9.",
      },
      {
        input: "nums = [3,2,4], target = 6",
        output: "[1,2]",
        explanation: "nums[1] + nums[2] = 2 + 4 = 6.",
      },
    ],
    constraints: [
      "2 <= nums.length <= 10000",
      "-1000000000 <= nums[i] <= 1000000000",
      "-1000000000 <= target <= 1000000000",
      "Exactly one valid answer exists.",
    ],
    testCases: [
      {
        input: '{"nums":[2,7,11,15],"target":9}',
        expectedOutput: "[0,1]",
        isHidden: false,
      },
      {
        input: '{"nums":[3,2,4],"target":6}',
        expectedOutput: "[1,2]",
        isHidden: false,
      },
      {
        input: '{"nums":[3,3],"target":6}',
        expectedOutput: "[0,1]",
        isHidden: true,
      },
    ],
  },
];

const seedCodingQuestions = async () => {
  try {
    await connectToDB();

    // Avoid inserting the same question repeatedly
    for (const question of codingQuestions) {
      await CodingQuestion.findOneAndUpdate(
        { title: question.title },
        question,
        { upsert: true, new: true, runValidators: true }
      );
    }

    console.log("Coding questions added successfully!");
  } catch (error) {
    console.error("Error adding coding questions:", error.message);
  } finally {
    process.exit();
  }
};

seedCodingQuestions();
