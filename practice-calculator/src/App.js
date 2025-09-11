import React from "react";
import ExpandQuizz from "./components/quizz/ExpandQuizz";
import FactorQuizz from "./components/quizz/FactorQuizz";

function App() {
  return (
    <div className="bg-light min-vh-100 d-flex align-items-center justify-content-center">
      <div className="container" style={{ maxWidth: "768px" }}>
        <h2 className="text-center mb-4">Expand Quizz</h2>
        <ExpandQuizz />
        <h2 className="text-center my-4">Factor Quizz</h2>
        <FactorQuizz />
      </div>
    </div>
  );
}

export default App;
