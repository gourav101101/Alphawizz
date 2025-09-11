import React, { useState, useRef, useCallback } from "react";

import ProgressBar from "../common/ProgressBar";
import QuestionNavigator from "../common/QuestionNavigator";
import QuestionDisplay from "./QuestionDisplay";
import Hints from "./Hints";
import MathKeyboard from "./MathKeyboard";
import MathInput from "./MathInput";
import ActionButtons from "../common/ActionButtons";
import Feedback from "../common/Feedback";
import { algebraQuestions } from "../../data/algebra";
import { evaluate } from "mathjs";

const questions = algebraQuestions.filter((q) => q.topic === "factor");

// Normalize mathfield/latex-like input to an expression mathjs can evaluate.
const normalizeForEval = (s = "") => {
  let t = String(s).trim();
  if (!t) return t;
  // Replace unicode minus (U+2212) with normal hyphen
  t = t.replace(/\u2212/g, "-");
  // Remove LaTeX \left and \right
  t = t.replace(/\\left|\\right/g, "");
  // Replace LaTeX times/multiplication symbols with *
  t = t.replace(/[×⋅·\\times\\cdot]/g, "*");
  // Remove whitespace
  t = t.replace(/\s+/g, "");
  // Convert ')(' -> ')*(' for implicit multiplication
  t = t.replace(/\)\(/g, ")*(");
  // Insert * between number and variable or number and '('
  t = t.replace(/([0-9])([a-zA-Z\(])/g, "$1*$2");
  // Insert * between ')' and variable/number
  t = t.replace(/(\))([a-zA-Z0-9])/g, "$1*$2");
  // Replace '^' with ** for exponent if needed (mathjs accepts ^)
  // mathjs supports ^, so keep it. But remove surrounding $ if present
  t = t.replace(/^\$(.*)\$$/, "$1");
  return t;
};

const extractVars = (expr) => {
  const names = (expr.match(/[a-zA-Z]+/g) || []);
  const skip = new Set(["e", "pi", "sin", "cos", "tan", "log", "sqrt"]);
  return Array.from(new Set(names.filter((n) => !skip.has(n))));
};

const isEquivalentAnswer = (userInput, expectedList = []) => {
  const u = normalizeForEval(userInput);
  for (const expected of expectedList) {
    const e = normalizeForEval(expected);

    // If either is empty, skip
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
          let val = Math.floor(Math.random() * 21) - 10; // -10..10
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
    } catch (err) {
      // parsing/evaluation failed for this expected; try next
      continue;
    }
  }
  return false;
};

function FactorQuizz() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [showHints, setShowHints] = useState(false);
  const [isCorrect, setIsCorrect] = useState(null);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const mathInputRef = useRef(null);

  const currentQuestion = questions[currentQuestionIndex];

  const handleNextQuestion = useCallback(() => {
    const nextIndex = (currentQuestionIndex + 1) % questions.length;
    setCurrentQuestionIndex(nextIndex);
    setUserAnswer("");
    setIsCorrect(null);
    setShowHints(false);
    setIsBookmarked(false);
    mathInputRef.current?.setValue("");
  }, [currentQuestionIndex]);

  const handlePreviousQuestion = useCallback(() => {
    const prevIndex = (currentQuestionIndex - 1 + questions.length) % questions.length;
    setCurrentQuestionIndex(prevIndex);
    setUserAnswer("");
    setIsCorrect(null);
    setShowHints(false);
    setIsBookmarked(false);
    mathInputRef.current?.setValue("");
  }, [currentQuestionIndex]);

  const handleVerify = () => {
    const isAnswerCorrect = isEquivalentAnswer(userAnswer, currentQuestion.solutionLatex);
    setIsCorrect(isAnswerCorrect);
  };

  const handleKeyboardInsert = (latex) => {
    mathInputRef.current?.insert(latex);
  };

  return (
    <div className="card shadow-lg p-5 my-5 border-light">
      <ProgressBar total={questions.length} current={currentQuestionIndex + 1} />
      <QuestionNavigator
        onPrevious={handlePreviousQuestion}
        onNext={handleNextQuestion}
        questionNumber={currentQuestionIndex + 1}
      />
      <div className="my-4">
        <QuestionDisplay
          questionText={currentQuestion.text}
          isBookmarked={isBookmarked}
          onBookmarkToggle={() => setIsBookmarked(!isBookmarked)}
        />
      </div>
      <Hints isShown={showHints} onToggle={() => setShowHints(!showHints)} hintText={currentQuestion.hint} />

      <div className="my-4 p-3 border rounded bg-light">
        <MathKeyboard onInsert={handleKeyboardInsert} />
        <div className="mt-3 position-relative">
          <MathInput
            ref={mathInputRef}
            onChange={setUserAnswer}
            placeholder={"e.g. (x-2)(x+2)"}
          />
          {isCorrect !== null && <Feedback isCorrect={isCorrect} />}
        </div>
      </div>

      <ActionButtons onVerify={handleVerify} onSkip={handleNextQuestion} />
    </div>
  );
}

export default FactorQuizz;
