import React, { useState, useRef, useCallback } from 'react';
import MathKeyboard from './MathKeyboard';
import MathInput from './MathInput';
import ActionButtons from '../common/ActionButtons';
import ProgressBar from '../common/ProgressBar';
import QuestionNavigator from '../common/QuestionNavigator';
import QuestionDisplay from './QuestionDisplay';
import Feedback from '../common/Feedback';
import Hints from './Hints';
import { evaluate } from 'mathjs';

// Normalize and equivalence utilities (copied and simplified)
const normalizeForEval = (s = '') => {
  let t = String(s).trim();
  if (!t) return t;
  t = t.replace(/\u2212/g, '-');
  t = t.replace(/\\left|\\right/g, '');
  t = t.replace(/[×⋅·]/g, '*');
  t = t.replace(/\\(?:times|cdot)/g, '*');
  t = t.replace(/\s+/g, '');
  t = t.replace(/\)\(/g, ')*(');
  t = t.replace(/([0-9])([a-zA-Z(])/g, '$1*$2');
  t = t.replace(/(\))([a-zA-Z0-9])/g, '$1*$2');
  t = t.replace(/^\$(.*)\$$/, '$1');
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
    } catch (err) {
      // parsing/evaluation failed for this expected; try next
    }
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

      <QuestionNavigator
        onPrevious={handlePreviousQuestion}
        onNext={handleNextQuestion}
        questionNumber={currentQuestionIndex + 1}
      />

      <div className="my-3">
        <QuestionDisplay
          questionText={currentQuestion?.text}
          isBookmarked={isBookmarked}
          onBookmarkToggle={() => setIsBookmarked(!isBookmarked)}
        />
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
