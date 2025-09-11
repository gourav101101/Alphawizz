import React from "react";
import { LightbulbIcon } from "../common/icons/LightbulbIcon";
import { ChevronDownIcon } from "../common/icons/ChevronDownIcon";

function Hints({ isShown, onToggle, hintText }) {
  return (
    <div className="text-center">
      <button
        onClick={onToggle}
        className="btn btn-link text-info text-decoration-none d-flex align-items-center justify-content-center mx-auto gap-2"
      >
        <LightbulbIcon style={{ width: "1.5rem", height: "1.5rem" }} />
        <span className="fw-semibold">Show Hints</span>
        <ChevronDownIcon
          style={{
            width: "1.25rem",
            height: "1.25rem",
            transition: "transform 0.3s",
            transform: isShown ? "rotate(180deg)" : "none",
          }}
        />
      </button>
      {isShown && (
        <div className="mt-3 p-3 bg-info-subtle border border-info-subtle text-info-emphasis rounded small">
          {hintText}
        </div>
      )}
    </div>
  );
}

export default Hints;
