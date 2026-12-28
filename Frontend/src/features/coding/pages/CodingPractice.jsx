
import { useEffect, useState } from "react";
import { getCodingQuestions } from "../services/coding.api";

function CodingPractice() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const data = await getCodingQuestions();
        setQuestions(data.questions);
      } catch (err) {
        console.error("Error fetching questions:", err);
        setError("Unable to load coding questions.");
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  if (loading) return <h2>Loading questions...</h2>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: "30px" }}>
      <h1>Coding Practice</h1>
      <p>Practice coding questions and improve your problem-solving skills.</p>

      {questions.length === 0 ? (
        <p>No coding questions available.</p>
      ) : (
        questions.map((question) => (
          <div
            key={question._id}
            style={{
              border: "1px solid #ddd",
              padding: "20px",
              marginBottom: "15px",
              borderRadius: "8px",
            }}
          >
            <h2>
  <a href={`/coding/${question._id}`}>
    {question.title}
  </a>
</h2>
            <p>Difficulty: {question.difficulty}</p>
            <p>Topics: {question.topics.join(", ")}</p>
            <p>{question.description}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default CodingPractice;
