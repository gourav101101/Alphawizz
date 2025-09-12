import React, { useState, useRef, useCallback, useEffect, useImperativeHandle, forwardRef } from 'react';
import { evaluate } from 'mathjs';
import 'mathlive';
import { FaBookmark, FaChartBar, FaCheck, FaCheckCircle, FaChevronDown, FaChevronLeft, FaChevronRight, FaLightbulb, FaThumbsDown, FaThumbsUp, FaTimes } from 'react-icons/fa';

// Helper components defined locally

function ActionButtons({ onVerify, onSkip }) {
  return (
    <div className="d-flex justify-content-between align-items-center pt-2 border-top">
      <div className="d-flex align-items-center gap-3 text-secondary">
        <span>Was this problem helpful?</span>
        <button className="btn btn-link text-secondary p-0">
          <FaThumbsUp style={{ width: "1.25rem", height: "1.25rem" }} />
        </button>
        <button className="btn btn-link text-secondary p-0">
          <FaThumbsDown style={{ width: "1.25rem", height: "1.25rem" }} />
        </button>
      </div>
      <div className="d-flex align-items-center gap-3">
        <button onClick={onSkip} className="btn btn-link text-secondary fw-semibold text-decoration-none">
          Skip topic
        </button>
        <button onClick={onSkip} className="btn btn-link text-secondary fw-semibold text-decoration-none">
          Skip problem
        </button>
        <button onClick={onVerify} className="btn btn-danger fw-bold px-5 py-3 d-flex align-items-center gap-2">
          <FaCheck style={{ width: "1.25rem", height: "1.25rem" }} />
          <span>Verify</span>
        </button>
      </div>
    </div>
  );
}

function ProgressBar({ total, current }) {
  return (
    <div className="d-flex justify-content-between align-items-center">
      <div className="d-flex align-items-center" style={{ gap: '0.5rem' }}>
        {Array.from({ length: total }).map((_, index) => {
          const circleStyle = { width: '2rem', height: '2rem' };
          if (index < current - 1) {
            return <FaCheckCircle key={index} className="text-secondary" style={circleStyle} />;
          }
          if (index === current - 1) {
            return (
              <div key={index} className="rounded-circle bg-dark d-flex align-items-center justify-content-center" style={circleStyle}>
                <FaCheckCircle className="text-white" style={{ width: '2rem', height: '2rem' }} />
              </div>
            );
          }
          return <div key={index} className="rounded-circle bg-light border" style={circleStyle}></div>;
        })}
      </div>
      <button className="btn btn-link text-secondary text-decoration-none d-flex align-items-center gap-2">
        <FaChartBar className="text-info" style={{ width: '1.5rem', height: '1.5rem' }} />
        <span className="fw-semibold">Summary</span>
      </button>
    </div>
  );
}

function QuestionNavigator({ onPrevious, onNext, questionNumber }) {
  return (
    <div className="d-flex justify-content-between align-items-center text-secondary border-bottom pb-4">
      <button onClick={onPrevious} className="btn btn-link text-secondary text-decoration-none d-flex align-items-center gap-2">
        <FaChevronLeft style={{ width: "1.25rem", height: "1.25rem" }} />
        <span className="fw-semibold">Previous Question</span>
      </button>
      <span className="fs-5 fw-bold text-dark">{questionNumber}</span>
      <button onClick={onNext} className="btn btn-link text-secondary text-decoration-none d-flex align-items-center gap-2">
        <span className="fw-semibold">Next Question</span>
        <FaChevronRight style={{ width: "1.25rem", height: "1.25rem" }} />
      </button>
    </div>
  );
}

function QuestionDisplay({ questionText, isBookmarked, onBookmarkToggle }) {
  return (
    <div className="d-flex align-items-center justify-content-between p-4 border rounded bg-light">
      <p className="fs-4 text-dark fst-italic m-0" style={{ fontFamily: "serif" }}>
        {questionText}
      </p>
      <button onClick={onBookmarkToggle} className="btn btn-link text-secondary p-0">
        <FaBookmark className={isBookmarked ? "text-info" : ""} style={{ width: "1.5rem", height: "1.5rem" }} fill={isBookmarked ? "currentColor" : "none"} />
      </button>
    </div>
  );
}

function Feedback({ isCorrect }) {
  const baseClasses = "position-absolute top-50 end-0 translate-middle-y d-flex align-items-center gap-2 fw-semibold px-3 py-1 rounded-pill small me-3";
  if (isCorrect) {
    return (
      <div className={`${baseClasses} bg-success-subtle text-success-emphasis`}>
        <FaCheckCircle style={{ width: "1.25rem", height: "1.25rem" }} />
        <span>Correct</span>
      </div>
    );
  }
  return (
    <div className={`${baseClasses} bg-danger-subtle text-danger-emphasis`}>
        <FaTimes style={{ width: "1.25rem", height: "1.25rem" }} />
        <span>Incorrect</span>
    </div>
  );
}

function Hints({ isShown, onToggle, hintText }) {
  return (
    <div className="text-center">
      <button onClick={onToggle} className="btn btn-link text-info text-decoration-none d-flex align-items-center justify-content-center mx-auto gap-2">
        <FaLightbulb style={{ width: "1.5rem", height: "1.5rem" }} />
        <span className="fw-semibold">Show Hints</span>
        <FaChevronDown style={{ width: "1.25rem", height: "1.25rem", transition: "transform 0.3s", transform: isShown ? "rotate(180deg)" : "none" }} />
      </button>
      {isShown && <div className="mt-3 p-3 bg-info-subtle border border-info-subtle text-info-emphasis rounded small">{hintText}</div>}
    </div>
  );
}

const mathKeyboardKeys = [
  { display: "x²", insert: "^{2}" }, { display: "x³", insert: "^{3}" }, { display: "x⁴", insert: "^{4}" },
  { display: "a^□", insert: "^{#0}" }, { display: "□/□", insert: "\\frac{#0}{#1}" }, { display: "(□)", insert: "\\left( #0 \\right)" },
  { display: "√□", insert: "\\sqrt{#0}" }, { display: "³√□", insert: "\\sqrt[3]{#0}" }, { display: "ⁿ√□", insert: "\\sqrt[#0]{#1}" },
  { display: "+", insert: "+" }, { display: "−", insert: "-" }, { display: "⋅", insert: "\\cdot" },
];

function MathKey({ display, onInsert }) {
  return <button onClick={onInsert} className="btn btn-light border d-flex align-items-center justify-content-center fs-5" style={{ height: "3rem" }} dangerouslySetInnerHTML={{ __html: display.replace("ⁿ", '□') }} />;
}

function MathKeyboard({ onInsert }) {
  return (
    <div className="d-grid gap-2" style={{ gridTemplateColumns: "repeat(6, 1fr)" }}>
      {mathKeyboardKeys.map((key) => <MathKey key={key.insert + key.display} display={key.display} onInsert={() => onInsert(key.insert)} />)}
    </div>
  );
}

const MathInput = forwardRef(({ onChange, placeholder = "" }, ref) => {
  const mf = useRef(null);
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const styleId = "mathlive-toggle-override";
    if (!document.getElementById(styleId)) {
      const style = document.createElement("style");
      style.id = styleId;
      style.innerHTML = `
        math-field::part(virtual-keyboard-toggle) { display: none !important; }
        math-field.form-control:focus, math-field:focus { box-shadow: none !important; outline: none !important; }
        math-field.form-control, math-field { background-color: transparent !important; }
      `;
      document.head.appendChild(style);
    }
  }, []);

  useEffect(() => {
    const mathField = mf.current;
    if (mathField) {
      const handleInput = (ev) => { const v = ev.target.value ?? ""; setValue(v); onChange(v); };
      const handleFocus = () => setFocused(true);
      const handleBlur = () => setFocused(false);
      mathField.addEventListener("input", handleInput);
      mathField.addEventListener("focus", handleFocus);
      mathField.addEventListener("blur", handleBlur);
      mathField.smartFence = true;
      mathField.virtualKeyboardMode = "off";
      try {
        const injectedStyleId = "mathlive-shadow-override";
        const sr = mathField.shadowRoot;
        if (sr && !sr.getElementById(injectedStyleId)) {
          const s = document.createElement("style");
          s.id = injectedStyleId;
          s.innerHTML = `
            .ML__placeholder, .ML__content, .ML__strut, .ML__base, mjx-container, mjx-mn, mjx-msup, mjx-mrow, mjx-mstyle {
              box-shadow: none !important; outline: none !important; text-shadow: none !important; -webkit-text-stroke: 0 !important;
              -webkit-font-smoothing: antialiased !important; filter: none !important; -webkit-filter: none !important; stroke: none !important;
              paint-order: normal !important; text-rendering: geometricPrecision !important;
            }
            svg { filter: none !important; -webkit-filter: none !important; }
          `;
          sr.appendChild(s);
        }
      } catch (e) {}
      return () => {
        try {
          mathField.removeEventListener("input", handleInput);
          mathField.removeEventListener("focus", handleFocus);
          mathField.removeEventListener("blur", handleBlur);
        } catch (e) {}
      };
    }
  }, [onChange, placeholder]);

  useImperativeHandle(ref, () => ({
    insert: (latex) => { mf.current?.insert(latex, { focus: true }); },
    setValue: (latex) => { mf.current?.setValue(latex); setValue(latex); },
  }));

  const showOverlay = !focused && (!value || value === "");

  return (
    <div style={{ position: 'relative', overflow: 'visible' }}>
      <math-field ref={mf} className="form-control form-control-lg fs-3 p-3" />
      {placeholder && showOverlay && <div style={{ position: 'absolute', left: '1rem', top: '1.8rem', pointerEvents: 'none', color: 'rgba(0,0,0,0.45)', fontSize: '1.25rem', lineHeight: '1', userSelect: 'none' }}>{placeholder}</div>}
    </div>
  );
});

// Main component

const normalizeForEval = (s = '') => {
  let t = String(s).trim();
  if (!t) return t;
  t = t.replace(/\u2212/g, '-').replace(/\\left|\\right/g, '').replace(/[×⋅·]/g, '*').replace(/\\(?:times|cdot)/g, '*').replace(/\s+/g, '').replace(/\)\(/g, ')*(').replace(/([0-9])([a-zA-Z(])/g, '$1*$2').replace(/(\))([a-zA-Z0-9])/g, '$1*$2').replace(/^\$(.*)\$$/, '$1');
  return t;
};

const extractVars = (expr) => {
  const names = (expr.match(/[a-zA-Z]+/g) || []);
  const skip = new Set(['e', 'pi', 'sin', 'cos', 'tan', 'log', 'sqrt']);
  return Array.from(new Set(names.filter((n) => !skip.has(n))));
};

const isEquivalentAnswer = (userInput, expectedList = []) => {
  const u = normalizeForEval(userInput);
  for (const expected of expectedList) {
    const e = normalizeForEval(expected);
    if (!u || !e) continue;
    try {
      const vars = Array.from(new Set([...extractVars(u), ...extractVars(e)]));
      if (vars.length === 0) {
        const vu = evaluate(u);
        const ve = evaluate(e);
        if (Number.isFinite(vu) && Number.isFinite(ve) && Math.abs(vu - ve) < 1e-9) return true;
        continue;
      }
      let allMatch = true;
      for (let i = 0; i < 6; i++) {
        const scope = {};
        for (const v of vars) {
          let val = Math.floor(Math.random() * 21) - 10;
          if (val === 0) val = 2;
          scope[v] = val;
        }
        const vu = evaluate(u, scope);
        const ve = evaluate(e, scope);
        if (!Number.isFinite(vu) || !Number.isFinite(ve) || Math.abs(vu - ve) > 1e-6) {
          allMatch = false;
          break;
        }
      }
      if (allMatch) return true;
    } catch (err) {}
  }
  return false;
};

const QuizRunner = ({ questions = [], title = 'Quiz' }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [showHints, setShowHints] = useState(false);
  const [isCorrect, setIsCorrect] = useState(null);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const mathInputRef = useRef(null);

  const currentQuestion = questions[currentQuestionIndex] || null;

  const handleNextQuestion = useCallback(() => {
    if (!questions || questions.length === 0) return;
    const nextIndex = (currentQuestionIndex + 1) % questions.length;
    setCurrentQuestionIndex(nextIndex);
    setUserAnswer('');
    setIsCorrect(null);
    setShowHints(false);
    setIsBookmarked(false);
    mathInputRef.current?.setValue('');
  }, [currentQuestionIndex, questions]);

  const handlePreviousQuestion = useCallback(() => {
    if (!questions || questions.length === 0) return;
    const prevIndex = (currentQuestionIndex - 1 + questions.length) % questions.length;
    setCurrentQuestionIndex(prevIndex);
    setUserAnswer('');
    setIsCorrect(null);
    setShowHints(false);
    setIsBookmarked(false);
    mathInputRef.current?.setValue('');
  }, [currentQuestionIndex, questions]);

  const handleVerify = () => {
    if (!currentQuestion) return;
    const ok = isEquivalentAnswer(userAnswer, currentQuestion.solutionLatex || []);
    setIsCorrect(ok);
  };

  const handleKeyboardInsert = (latex) => {
    mathInputRef.current?.insert(latex);
  };

  if (!questions || questions.length === 0) {
    return (
      <div className="card shadow-sm p-3 my-3">
        <div className="text-muted">No questions available for this selection.</div>
      </div>
    );
  }

  return (
    <div className="card shadow-lg p-4 my-3 border-light">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="m-0">{title}</h5>
        <ProgressBar total={questions.length} current={currentQuestionIndex + 1} />
      </div>

      <QuestionNavigator onPrevious={handlePreviousQuestion} onNext={handleNextQuestion} questionNumber={currentQuestionIndex + 1} />

      <div className="my-3">
        <QuestionDisplay questionText={currentQuestion?.text} isBookmarked={isBookmarked} onBookmarkToggle={() => setIsBookmarked(!isBookmarked)} />
      </div>

      <Hints isShown={showHints} onToggle={() => setShowHints(!showHints)} hintText={currentQuestion?.hint} />

      <div className="my-3 p-3 border rounded bg-light">
        <MathKeyboard onInsert={handleKeyboardInsert} />
        <div className="mt-3 position-relative">
          <MathInput ref={mathInputRef} onChange={setUserAnswer} placeholder={"Answer here"} />
          {isCorrect !== null && <Feedback isCorrect={isCorrect} />}
        </div>
      </div>

      <ActionButtons onVerify={handleVerify} onSkip={handleNextQuestion} />
    </div>
  );
};

export default QuizRunner;
