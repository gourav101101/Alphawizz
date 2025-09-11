import React from "react";
import { ChevronLeftIcon } from "./icons/ChevronLeftIcon";
import { ChevronRightIcon } from "./icons/ChevronRightIcon";

function QuestionNavigator({ onPrevious, onNext, questionNumber }) {
  return (
    <div className="d-flex justify-content-between align-items-center text-secondary border-bottom pb-4">
      <button
        onClick={onPrevious}
        className="btn btn-link text-secondary text-decoration-none d-flex align-items-center gap-2"
      >
        <ChevronLeftIcon style={{ width: "1.25rem", height: "1.25rem" }} />
        <span className="fw-semibold">Previous Question</span>
      </button>

      <span className="fs-5 fw-bold text-dark">{questionNumber}</span>

      <button
        onClick={onNext}
        className="btn btn-link text-secondary text-decoration-none d-flex align-items-center gap-2"
      >
        <span className="fw-semibold">Next Question</span>
        <ChevronRightIcon style={{ width: "1.25rem", height: "1.25rem" }} />
      </button>
    </div>
  );
}

export default QuestionNavigator;
