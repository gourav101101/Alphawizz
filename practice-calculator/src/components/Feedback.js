import React from "react";
import { CheckIcon } from "./icons/CheckIcon";
import { XIcon } from "./icons/XIcon";

function Feedback({ isCorrect }) {
  const baseClasses =
    "position-absolute top-50 end-0 translate-middle-y d-flex align-items-center gap-2 fw-semibold px-3 py-1 rounded-pill small me-3";

  if (isCorrect) {
    return (
      <div className={`${baseClasses} bg-success-subtle text-success-emphasis`}>
        <CheckIcon style={{ width: "1.25rem", height: "1.25rem" }} />
        <span>Correct</span>
      </div>
    );
  }

  return (
    <div className={`${baseClasses} bg-danger-subtle text-danger-emphasis`}>
      <XIcon style={{ width: "1.25rem", height: "1.25rem" }} />
      <span>Incorrect</span>
    </div>
  );
}

export default Feedback;
