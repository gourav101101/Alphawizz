import React from "react";
import { BookmarkIcon } from "../common/icons/BookmarkIcon";

function QuestionDisplay({ questionText, isBookmarked, onBookmarkToggle }) {
  return (
    <div className="d-flex align-items-center justify-content-between p-4 border rounded bg-light">
      <p
        className="fs-4 text-dark fst-italic m-0"
        style={{ fontFamily: "serif" }}
      >
        {questionText}
      </p>
      <button
        onClick={onBookmarkToggle}
        className="btn btn-link text-secondary p-0"
      >
        <BookmarkIcon
          className={isBookmarked ? "text-info" : ""}
          style={{ width: "1.5rem", height: "1.5rem" }}
          fill={isBookmarked ? "currentColor" : "none"}
        />
      </button>
    </div>
  );
}

export default QuestionDisplay;
