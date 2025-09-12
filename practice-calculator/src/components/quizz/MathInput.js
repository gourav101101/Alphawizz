import React, {
  useRef,
  useEffect,
  useImperativeHandle,
  forwardRef,
  useState,
} from "react";
import "mathlive";

const MathInput = forwardRef(({ onChange, placeholder = "" }, ref) => {
  const mf = useRef(null);
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);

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
      const handleInput = (ev) => {
        const v = ev.target.value ?? "";
        setValue(v);
        onChange(v);
      };
      const handleFocus = () => setFocused(true);
      const handleBlur = () => setFocused(false);

      mathField.addEventListener("input", handleInput);
      mathField.addEventListener("focus", handleFocus);
      mathField.addEventListener("blur", handleBlur);

      // Set MathLive options
      mathField.smartFence = true;
      mathField.virtualKeyboardMode = "off";

      // Helper to aggressively remove rendering artifacts on a node and its descendants
      const removeArtifacts = (root) => {
        if (!root) return;
        try {
          const nodes = root.querySelectorAll ? root.querySelectorAll('*') : [];
          // also include root if it's an element
          if (root instanceof Element) {
            nodes.forEach((n) => {
              try {
                n.style.boxShadow = 'none';
                n.style.outline = 'none';
                n.style.textShadow = 'none';
                n.style.background = 'transparent';
                n.style.webkitTextStroke = '0';
                n.style.webkitFontSmoothing = 'antialiased';
                n.style.filter = 'none';
                n.style.webkitFilter = 'none';
                n.style.stroke = 'none';
                n.style.fill = 'currentColor';
              } catch (e) {
                // ignore
              }
            });
            // also apply to root itself
            try {
              root.style.boxShadow = 'none';
              root.style.outline = 'none';
              root.style.textShadow = 'none';
              root.style.background = 'transparent';
              root.style.webkitTextStroke = '0';
              root.style.webkitFontSmoothing = 'antialiased';
              root.style.filter = 'none';
              root.style.webkitFilter = 'none';
              root.style.stroke = 'none';
              root.style.fill = 'currentColor';
            } catch (e) {}
          }
        } catch (e) {}
      };

      // Inject styling into the math-field's shadow DOM to remove any
      // lingering text-shadow or rendering artifacts (affects superscripts/powers)
      try {
        const injectedStyleId = "mathlive-shadow-override";
        const sr = mathField.shadowRoot;
        if (sr) {
          if (!sr.getElementById(injectedStyleId)) {
            const s = document.createElement("style");
            s.id = injectedStyleId;
            s.innerHTML = `
              /* Reset rendering artifacts inside the MathLive shadow DOM */
              * {
                box-shadow: none !important;
                outline: none !important;
                text-shadow: none !important;
                -webkit-text-stroke: 0 !important;
                -webkit-font-smoothing: antialiased !important;
                background: transparent !important;
                filter: none !important;
                -webkit-filter: none !important;
                stroke: none !important;
                fill: currentColor !important;
                paint-order: normal !important;
                text-rendering: geometricPrecision !important;
              }
              /* Target MathJax / MathLive rendering nodes that show superscripts */
              .ML__placeholder, .ML__content, mjx-container, mjx-mn, mjx-msup, mjx-mrow, mjx-mstyle {
                text-shadow: none !important;
                filter: none !important;
              }
              svg {
                filter: none !important;
                -webkit-filter: none !important;
              }
            `;
            sr.appendChild(s);
          }

          // Initial cleanup
          removeArtifacts(sr);

          // Observe for changes and clean newly added nodes (MathLive rerenders often)
          const observer = new MutationObserver((mutations) => {
            for (const m of mutations) {
              if (m.addedNodes && m.addedNodes.length) {
                m.addedNodes.forEach((n) => removeArtifacts(n));
              }
              if (m.target) removeArtifacts(m.target);
            }
          });
          observer.observe(sr, { childList: true, subtree: true });

          // Store observer so we can disconnect on cleanup
          mathField._mlArtifactObserver = observer;
        }
      } catch (e) {
        // ignore if shadowRoot is not accessible in some environments
      }

      // Also apply inline styles directly to the mathField element
      try {
        removeArtifacts(mathField);
      } catch (e) {}

      // cleanup function will remove observer and event listeners
      return () => {
        try {
          const obs = mathField._mlArtifactObserver;
          if (obs && obs.disconnect) obs.disconnect();
        } catch (e) {}
        try {
          mathField.removeEventListener("input", handleInput);
          mathField.removeEventListener("focus", handleFocus);
          mathField.removeEventListener("blur", handleBlur);
        } catch (e) {}
      };
    }
  }, [onChange, placeholder]);

  useImperativeHandle(ref, () => ({
    insert: (latex) => {
      mf.current?.insert(latex, { focus: true });
    },
    setValue: (latex) => {
      mf.current?.setValue(latex);
      setValue(latex);
    },
  }));

  // The placeholder is now an overlay div to avoid MathLive's internal
  // placeholder rendering (which was producing shadows on superscripts).
  const showOverlay = !focused && (!value || value === "");

  return (
    <div style={{ position: 'relative' }}>
      <math-field
        ref={mf}
        className="form-control form-control-lg fs-3 p-3"
      />
      {placeholder && showOverlay && (
        <div
          style={{
            position: 'absolute',
            left: '1rem',
            top: '0.8rem',
            pointerEvents: 'none',
            color: 'rgba(0,0,0,0.45)',
            fontSize: '1.25rem',
            lineHeight: '1',
            userSelect: 'none',
          }}
        >
          {placeholder}
        </div>
      )}
    </div>
  );
});

export default MathInput;
