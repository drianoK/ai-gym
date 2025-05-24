import React, { useState } from "react";
import "./App.css";
import CircularProgress from "@mui/material/CircularProgress";
import OpenAI from "openai";

const App = () => {
  const [selectedWeakMuscles, setSelectedWeakMuscles] = useState([]);
  const [selectedTraningSplit, setSelectedTraningSplit] = useState("");
  const [openAiResponse, setOpenAiResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const traningSplit = ["Push pull leg", "Bro split", "Upper lower", "Full body", "Strong man"];
  const weakMuscle = ["Chest", "Back", "Legs", "Shoulders", "Triceps", "Biceps", "Abs"];
  const openai = new OpenAI({
    apiKey: import.meta.env.VITE_API_KEY,
    dangerouslyAllowBrowser: true,
  });

  const handleTrainingSplitClick = (traning) => {
    setSelectedTraningSplit(traning);
  };

  const handleWeakMuscleClick = (muscle) => {
    setSelectedWeakMuscles((prev) => {
      if (prev.includes(muscle)) {
        return prev.filter((item) => item !== muscle);
      }
      if (prev.length < 2) {
        return [...prev, muscle];
      }
      return prev;
    });
  };

  const onSubmit = async () => {
    setLoading(true);
    try {
      const response = await openai.responses.create({
        model: "gpt-4.1-mini",
        input: `Generate a workout program with the selected items: Training split-${selectedTraningSplit} Weak Muscled-${selectedWeakMuscles}`,
      });
      setOpenAiResponse(response.output_text);
    } catch (err) {
      console.error("OpenAI API Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px", textAlign: "center" }}>
      <h1>Workout Generator</h1>
      <div style={{ border: "1px solid lightblue", padding: "10px" }}>
        <h4> Training split</h4>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {traningSplit.map((traning, i) => (
            <button
              key={i}
              onClick={() => handleTrainingSplitClick(traning)}
              style={{ backgroundColor: selectedTraningSplit.includes(traning) && "lightblue" }}
            >
              {traning}
            </button>
          ))}
        </div>
      </div>
      <div style={{ border: "1px solid lightblue", padding: "10px" }}>
        <h4> Weak muscle (max 2)</h4>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {weakMuscle.map((muscle, i) => (
            <button
              key={i}
              onClick={() => handleWeakMuscleClick(muscle)}
              disabled={!selectedWeakMuscles.includes(muscle) && selectedWeakMuscles.length >= 2}
              style={{
                backgroundColor: selectedWeakMuscles.includes(muscle) ? "lightblue" : "inherit",
                border: "1px solid black",
                cursor: "pointer",
              }}
            >
              {muscle}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", gap: "20px", justifyContent: "space-evenly" }}>
        <button
          disabled={!selectedTraningSplit || selectedWeakMuscles.length < 2}
          onClick={onSubmit}
          style={{ width: "100px", border: "1px solid lightblue" }}
        >
          Submit
        </button>
        {openAiResponse && (
          <button style={{ border: "1px solid lightblue" }} onClick={() => setOpenAiResponse("")}>
            Clear
          </button>
        )}
      </div>

      {loading && (
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
          <CircularProgress />
          <span>Loading...</span>
        </div>
      )}
      {!loading && openAiResponse && (
        <div style={{ whiteSpace: "pre-line", border: "1px solid lightblue", maxWidth: "700", margin: "20px auto", padding: "20px" }}>
          {openAiResponse}
        </div>
      )}
    </div>
  );
};

export default App;
