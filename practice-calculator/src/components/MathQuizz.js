import React, { useState, useRef, useCallback } from "react";

import ProgressBar from "./ProgressBar";
import QuestionNavigator from "./QuestionNavigator";
import QuestionDisplay from "./QuestionDisplay";
import Hints from "./Hints";
import MathKeyboard from "./MathKeyboard";
import MathInput from "./MathInput";
import ActionButtons from "./ActionButtons";
import Feedback from "./Feedback";

const questions = [
  {
    id: 1,
    text: "expand 3 × (9 + 2)",
    latex: "3 \\times (9 + 2)",
    hint: "Use the distributive property: a × (b + c) = a × b + a × c.",
    solutionLatex: ["3 \\times 9 + 3 \\times 2", "33"],
  },
  {
    id: 2,
    text: "simplify x² ⋅ x³",
    latex: "x^2 \\cdot x^3",
    hint: "When multiplying powers with the same base, add the exponents.",
    solutionLatex: ["x^5"],
  },
  {
    id: 3,
    text: "solve for x: 2x + 5 = 11",
    latex: "2x + 5 = 11",
    hint: "First, isolate the term with x by subtracting from both sides.",
    solutionLatex: ["x=3"],
  },
  {
    id: 4,
    text: "find the root of √64",
    latex: "\\sqrt{64}",
    hint: "What number, when multiplied by itself, equals 64?",
    solutionLatex: ["8"],
  },
  {
    id: 5,
    text: "expand (x + 2)²",
    latex: "(x+2)^2",
    hint: "Remember the formula (a+b)² = a² + 2ab + b².",
    solutionLatex: ["x^2+4x+4"],
  },
];

function MathQuizz() {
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
    const prevIndex =
      (currentQuestionIndex - 1 + questions.length) % questions.length;
    setCurrentQuestionIndex(prevIndex);
    setUserAnswer("");
    setIsCorrect(null);
    setShowHints(false);
    setIsBookmarked(false);
    mathInputRef.current?.setValue("");
  }, [currentQuestionIndex]);

  const handleVerify = () => {
    const answer = userAnswer.replace(/\s/g, "");
    const isAnswerCorrect = currentQuestion.solutionLatex.some(
      (solution) => solution.replace(/\s/g, "") === answer
    );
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
      <Hints
        isShown={showHints}
        onToggle={() => setShowHints(!showHints)}
        hintText={currentQuestion.hint}
      />

      <div className="my-4 p-3 border rounded bg-light">
        <MathKeyboard onInsert={handleKeyboardInsert} />
        <div className="mt-3 position-relative">
          <MathInput ref={mathInputRef} onChange={setUserAnswer} />
          {isCorrect !== null && <Feedback isCorrect={isCorrect} />}
        </div>
      </div>

      <ActionButtons onVerify={handleVerify} onSkip={handleNextQuestion} />
    </div>
  );
}

export default MathQuizz;
