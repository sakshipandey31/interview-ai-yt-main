

const express = require("express");
const router = express.Router();

const {
  executeCode,
} = require("../controllers/codingExecution.controller");

// Temporary test route
router.get("/test", (req, res) => {
  console.log("Coding execution route is working!");

  res.json({
    success: true,
    message: "Coding execution route is connected!"
  });
});

router.post("/execute", executeCode);

module.exports = router;
