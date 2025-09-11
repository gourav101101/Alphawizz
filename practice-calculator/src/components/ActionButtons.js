import React from "react";
import { ThumbsUpIcon } from "./icons/ThumbsUpIcon";
import { ThumbsDownIcon } from "./icons/ThumbsDownIcon";

function ActionButtons({ onVerify, onSkip }) {
  return (
    <div className="d-flex justify-content-between align-items-center  pt-2 border-top">
      <div className="d-flex align-items-center gap-3 text-secondary">
        <span>Was this problem helpful?</span>
        <button className="btn btn-link text-secondary p-0">
          <ThumbsUpIcon style={{ width: "1.25rem", height: "1.25rem" }} />
        </button>
        <button className="btn btn-link text-secondary p-0">
          <ThumbsDownIcon style={{ width: "1.25rem", height: "1.25rem" }} />
        </button>
      </div>
      <div className="d-flex align-items-center gap-3">
        <button
          onClick={onSkip}
          className="btn btn-link text-secondary fw-semibold text-decoration-none"
        >
          Skip topic
        </button>
        <button
          onClick={onSkip}
          className="btn btn-link text-secondary fw-semibold text-decoration-none"
        >
          Skip problem
        </button>
        <button
          onClick={onVerify}
          className="btn btn-danger fw-bold px-5 py-3"
        >
          Verify
        </button>
      </div>
    </div>
  );
}

export default ActionButtons;
