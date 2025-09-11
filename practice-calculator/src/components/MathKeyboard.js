import React from "react";

// Keys updated to use explicit MathLive placeholders (#0, #1)
// to ensure correct cursor placement and tabbing behavior.
const keys = [
  // Row 1
  { display: "x²", insert: "^{2}" },
  { display: "x³", insert: "^{3}" },
  { display: "x⁴", insert: "^{4}" },
  // 4th key: generic power placeholder without the 'x' base
  { display: "a^□", insert: "^{#0}" },
  // 5th key: explicit placeholders for numerator (#0) and denominator (#1)
  { display: "□/□", insert: "\\frac{#0}{#1}" },
  // 6th key: cursor inside the parentheses
  { display: "(□)", insert: "\\left( #0 \\right)" },

  // Row 2
  { display: "√□", insert: "\\sqrt{#0}" },
  { display: "³√□", insert: "\\sqrt[3]{#0}" },
  { display: "ⁿ√□", insert: "\\sqrt[#0]{#1}" },
  { display: "+", insert: "+" },
  { display: "−", insert: "-" },
  { display: "⋅", insert: "\\cdot" },
];

function MathKey({ display, onInsert }) {
  return (
    <button
      onClick={onInsert}
      className="btn btn-light border d-flex align-items-center justify-content-center fs-5"
      style={{ height: "3rem" }}
      // Replace □ with styled placeholder, and show sup for 'ⁿ'
      dangerouslySetInnerHTML={{
        __html: display
          .replace(/□/g, '<span class="text-black-50">□</span>')
          .replace("ⁿ", '<sup class="text-black-50">□</sup>'),
      }}
    />
  );
}

function MathKeyboard({ onInsert }) {
  return (
    <div
      className="d-grid gap-2"
      style={{ gridTemplateColumns: "repeat(6, 1fr)" }}
    >
      {keys.map((key) => (
        <MathKey
          key={key.insert + key.display}
          display={key.display}
          onInsert={() => onInsert(key.insert)}
        />
      ))}
    </div>
  );
}

export default MathKeyboard;
