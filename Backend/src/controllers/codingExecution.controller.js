

const executeCode = async (req, res) => {
  console.log("Execute Code API called!");

  try {
    const { code, language, stdin = "" } = req.body;

    if (typeof code !== "string" || !code.trim() || !language) {
      return res.status(400).json({
        success: false,
        message: "Code and language are required",
      });
    }

    const languageIds = {
      cpp: 54,
      java: 62,
      python: 71,
      javascript: 63,
    };

    const languageId = languageIds[language];

    if (!languageId) {
      return res.status(400).json({
        success: false,
        message: "Unsupported programming language",
      });
    }

    const judge0Url = process.env.JUDGE0_API_URL?.replace(/\/+$/, "");

    if (!judge0Url) {
      throw new Error("Judge0 URL is missing in .env");
    }

    // Helper function to safely read Judge0 responses
    const readJudge0Response = async (response, stage) => {
      const responseText = await response.text();

      console.log(`Judge0 ${stage} status:`, response.status);
      console.log(`Judge0 ${stage} content-type:`,
        response.headers.get("content-type"));

      let data;

      try {
        data = JSON.parse(responseText);
      } catch (error) {
        console.error(`Judge0 ${stage} returned:`,
          responseText.slice(0, 500));

        throw new Error(
          `Judge0 ${stage} returned non-JSON response. HTTP ${response.status}`
        );
      }

      if (!response.ok) {
    console.log("JUDGE0 ERROR STATUS:", response.status);
    console.log("JUDGE0 ERROR DATA:", data);

    throw new Error(
        JSON.stringify(data)
    );
}

      return data;
    };

    // Step 1: Submit code
    const submissionResponse = await fetch(
      `${judge0Url}/submissions?base64_encoded=false&wait=false`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          source_code: code,
          language_id: languageId,
          stdin: stdin,
        }),
      }
    );

    const submission = await readJudge0Response(
      submissionResponse,
      "submission"
    );
    console.log("FULL JUDGE0 SUBMISSION:", submission);

    if (!submission.token) {
      throw new Error("Judge0 did not return a submission token");
    }

    // Step 2: Get execution result
    let result;

    for (let attempt = 0; attempt < 20; attempt++) {
      await new Promise(resolve => setTimeout(resolve, 1000));

      const resultResponse = await fetch(
        `${judge0Url}/submissions/${submission.token}?base64_encoded=false`,
        {
          headers: {
            "Accept": "application/json",
          },
        }
      );

      result = await readJudge0Response(
        resultResponse,
        "execution result"
      );

      if (result.status?.id !== 1 && result.status?.id !== 2) {
        break;
      }
    }

    if (!result || result.status?.id === 1 || result.status?.id === 2) {
      return res.status(504).json({
        success: false,
        message: "Code execution is taking too long. Please try again.",
      });
    }

    // Step 3: Return output
    return res.status(200).json({
      success: true,
      output: result.stdout || "",
      error: result.stderr || result.compile_output || result.message || "",
      status: result.status?.description || "Unknown",
      time: result.time || null,
    });

  } catch (error) {
    console.error("Code execution error:", error);
    console.error(error.stack);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { executeCode };
