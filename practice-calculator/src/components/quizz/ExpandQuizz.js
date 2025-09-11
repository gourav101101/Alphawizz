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

const questions = algebraQuestions.filter(q => q.topic === 'expand');

function ExpandQuizz() {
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
  }, [currentQuestionIndex, questions.length]);

  const handlePreviousQuestion = useCallback(() => {
    const prevIndex =
      (currentQuestionIndex - 1 + questions.length) % questions.length;
    setCurrentQuestionIndex(prevIndex);
    setUserAnswer("");
    setIsCorrect(null);
    setShowHints(false);
    setIsBookmarked(false);
    mathInputRef.current?.setValue("");
  }, [currentQuestionIndex, questions.length]);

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

export default ExpandQuizz;
