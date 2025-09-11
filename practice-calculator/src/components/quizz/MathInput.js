import React, {
  useRef,
  useEffect,
  useImperativeHandle,
  forwardRef,
} from "react";
import "mathlive";

const MathInput = forwardRef(({ onChange }, ref) => {
  const mf = useRef(null);

  // This useEffect runs only once to inject a global style to hide the toggle.
  // This is a robust way to hide the element when component properties fail.
  useEffect(() => {
    const styleId = "mathlive-toggle-override";
    if (!document.getElementById(styleId)) {
      const style = document.createElement("style");
      style.id = styleId;
      style.innerHTML = `
        math-field::part(virtual-keyboard-toggle) {
          display: none !important;
        }
      `;
      document.head.appendChild(style);
    }
  }, []);

  useEffect(() => {
    const mathField = mf.current;
    if (mathField) {
      mathField.addEventListener("input", (ev) => {
        onChange(ev.target.value);
      });

      // Set MathLive options
      mathField.smartFence = true;
      mathField.virtualKeyboardMode = "off";
    }
  }, [onChange]);

  useImperativeHandle(ref, () => ({
    insert: (latex) => {
      mf.current?.insert(latex, { focus: true });
    },
    setValue: (latex) => {
      mf.current?.setValue(latex);
    },
  }));

  return (
    <math-field
      ref={mf}
      className="form-control form-control-lg fs-3 p-3"

    />
  );
});

export default MathInput;
