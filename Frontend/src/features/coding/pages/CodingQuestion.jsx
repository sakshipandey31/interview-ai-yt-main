
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getCodingQuestionById } from "../services/coding.api";
import Editor from "@monaco-editor/react";


function CodingQuestion() {
  const { id } = useParams();

  const [question, setQuestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [language, setLanguage] = useState("cpp");

  const [code, setCode] = useState(
    "#include <iostream>\nusing namespace std;\n\nint main() {\n    return 0;\n}"
  );

  useEffect(() => {
    const fetchQuestion = async () => {
      try {
        const data = await getCodingQuestionById(id);
        setQuestion(data.question);
      } catch (err) {
        console.error(err);
        setError("Unable to load this question.");
      } finally {
        setLoading(false);
      }
    };

    fetchQuestion();
  }, [id]);

  if (loading) return <h2>Loading question...</h2>;
  if (error) return <p>{error}</p>;
  if (!question) return <p>Question not found.</p>;

  return (
    <div style={{ padding: "30px", maxWidth: "900px" }}>
      <h1>{question.title}</h1>

      <p>Difficulty: {question.difficulty}</p>
      <p>Topics: {question.topics.join(", ")}</p>

      <h2>Problem Description</h2>
      <p>{question.description}</p>

      <h2>Examples</h2>

      {question.examples.map((example, index) => (
        <div
          key={index}
          style={{
            background: "#f3f4f6",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "8px",
          }}
        >
          <p><strong>Input:</strong> {example.input}</p>
          <p><strong>Output:</strong> {example.output}</p>
          <p><strong>Explanation:</strong> {example.explanation}</p>
        </div>
      ))}

      <h2>Constraints</h2>

      <ul>
        {question.constraints.map((constraint, index) => (
          <li key={index}>{constraint}</li>
        ))}
      </ul>

<h2>Code Editor</h2>

<select
  value={language}
  onChange={(e) => setLanguage(e.target.value)}
>
  <option value="cpp">C++</option>
  <option value="java">Java</option>
  <option value="python">Python</option>
  <option value="javascript">JavaScript</option>
</select>

<Editor
  height="400px"
  theme="vs-dark"
  language={language}
  value={code}
  onChange={(value) => setCode(value || "")}
/>
<button
  onClick={() => alert("Code execution will be added using Judge0!")}
  style={{
    marginTop: "15px",
    padding: "10px 25px",
    backgroundColor: "#16a34a",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  }}
>
  Run Code
</button>

    </div>
  );
}

export default CodingQuestion;
