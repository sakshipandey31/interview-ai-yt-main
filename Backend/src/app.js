
const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const submissionRoutes = require("./routes/submission.routes");

const app = express();

app.use(express.json());
app.use(cookieParser());


app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

/* Require all the routes here */
const authRouter = require("./routes/auth.routes");
const interviewRouter = require("./routes/interview.routes");
const codingRouter = require("./routes/coding.routes"); // NEW
const codingExecutionRouter = require("./routes/codingExecution.routes");

/* Use all the routes here */
app.use("/api/auth", authRouter);
app.use("/api/interview", interviewRouter);
app.use("/api/coding", codingRouter); // NEW
app.use("/api/coding", codingExecutionRouter);
app.use("/api/submissions", submissionRoutes);

module.exports = app;
