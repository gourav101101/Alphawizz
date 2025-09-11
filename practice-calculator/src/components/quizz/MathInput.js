import React, {
  useRef,
  useEffect,
  useImperativeHandle,
  forwardRef,
} from "react";
import "mathlive";

const MathInput = forwardRef(({ onChange, placeholder = "" }, ref) => {
  const mf = useRef(null);

  // This useEffect runs only once to inject a global style to hide the toggle
  // and remove the default focus shadow/outline that was causing a dark
  // shadow when the field had focus or a placeholder.
  useEffect(() => {
    const styleId = "mathlive-toggle-override";
    if (!document.getElementById(styleId)) {
      const style = document.createElement("style");
      style.id = styleId;
      style.innerHTML = `
        /* hide virtual keyboard toggle */
        math-field::part(virtual-keyboard-toggle) {
          display: none !important;
        }
        /* remove bootstrap-like focus shadow / outline on math-field */
        math-field.form-control:focus,
        math-field:focus {
          box-shadow: none !important;
          outline: none !important;
        }
        /* make background transparent so placeholder looks normal */
        math-field.form-control,
        math-field {
          background-color: transparent !important;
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

      // Set placeholder attribute so it shows inside the field
      if (placeholder) {
        try {
          mathField.setAttribute("placeholder", placeholder);
        } catch (e) {
          // ignore if setting attribute fails on certain versions
        }
      }
    }
  }, [onChange, placeholder]);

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
      placeholder={placeholder}

    />
  );
});

export default MathInput;
