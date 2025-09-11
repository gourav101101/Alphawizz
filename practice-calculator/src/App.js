import React from "react";
import MathQuizz from "./components/MathQuizz";

function App() {
  return (
    <div className="bg-light min-vh-100 d-flex align-items-center justify-content-center">
      <div className="container" style={{ maxWidth: "768px" }}>
        <MathQuizz />
      </div>
    </div>
  );
}

export default App;
