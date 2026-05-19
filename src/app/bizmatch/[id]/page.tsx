"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect, useMemo } from "react";
import { questions, START_QUESTION, getNextQuestion, getTotalQuestions } from "@/lib/bizmatch-data";

export default function BizMatchQuestion() {
  const router = useRouter();
  const [questionId, setQuestionId] = useState<string>(START_QUESTION);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [selectedAnswer, setSelectedAnswer] = useState<string | string[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showAIMessage, setShowAIMessage] = useState(false);

  // Route-id extraction
  useEffect(() => {
    if (typeof window === "undefined") return;
    const segs = window.location.pathname.split("/").filter(Boolean);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setQuestionId(segs[segs.length - 1] || START_QUESTION);
  }, []);

  // Load answers from localStorage on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = localStorage.getItem("bizmatchAnswers");
    if (saved) {
      try {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setAnswers(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse answers from localStorage", e);
      }
    }
  }, []);

  // Persist answers to localStorage
  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem("bizmatchAnswers", JSON.stringify(answers));
  }, [answers]);

  // Memoise current question
  const currentQuestion = useMemo(() => {
    return questions[questionId] || undefined;
  }, [questionId]);

  // Redirect for unknown ids — separate, always-callable effect
  useEffect(() => {
    if (!currentQuestion && typeof window !== "undefined") {
      router.push("/bizmatch/results");
    }
  }, [currentQuestion, router]);

  // Answer selection hook
  const answeredCount = Object.keys(answers).length;
  const totalQuestions = useMemo(() => getTotalQuestions(answers), [answers]);
  const progress = totalQuestions > 0 ? (answeredCount / totalQuestions) * 100 : 0;

  const handleSelect = (answer: string | string[]) => {
    setSelectedAnswer(answer);
    setIsLoading(true);
    setShowAIMessage(true);
  };

  // Proceed to next question after the AI-delay
  useEffect(() => {
    if (!showAIMessage || selectedAnswer === null) return;

    const timer = setTimeout(() => {
      const nextId = getNextQuestion(questionId, selectedAnswer as string, answers);
      setAnswers(prev => ({ ...prev, [questionId]: selectedAnswer }));
      if (nextId) {
        router.push(`/bizmatch/${nextId}`);
      } else {
        router.push("/bizmatch/results");
      }
      setIsLoading(false);
      setShowAIMessage(false);
      setSelectedAnswer(null);
    }, 1500);

    return () => clearTimeout(timer);
  }, [showAIMessage, selectedAnswer, questionId, answers, router]);

  if (!currentQuestion) return null;

  return (
    <div className="min-h-screen bg-bg-beige p-4">
      <div className="w-full max-w-2xl mx-auto rounded-3xl bg-bg-card p-6">
        {/* Progress bar */}
        <div className="mb-4">
          <div className="w-full h-1 bg-bg-card rounded-full overflow-hidden">
            <div className="bg-accent h-full transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Question number */}
        <p className="text-muted text-xs uppercase tracking-widest mb-2">
          Question {answeredCount + 1} of {totalQuestions}
        </p>

        {/* Question text */}
        <h2 className="text-lg font-bold mb-6 max-w-[620px]">{currentQuestion.text}</h2>

        {/* Answer options */}
        <div className="space-y-4 mb-8">
          {(currentQuestion.type === "single" || currentQuestion.type === "multi") && currentQuestion.options
            ? currentQuestion.options.map((option, index) => (
                <button
                  key={index}
                  value={option}
                  onClick={() => handleSelect(option)}
                  className={`w-full text-left rounded-full border-2 border-primary/30 px-6 py-3 transition-all duration-200 ${
                    Array.isArray(selectedAnswer)
                      ? selectedAnswer.includes(option)
                        ? "border-accent bg-accent/10"
                        : "hover:border-accent hover:bg-accent/5"
                      : selectedAnswer === option
                      ? "border-accent bg-accent/10"
                      : "hover:border-accent hover:bg-accent/5"
                  }`}
                >
                  {option}
                </button>
              ))
            : currentQuestion.type === "text"
            ? (
              <textarea
                value={typeof selectedAnswer === "string" ? selectedAnswer : ""}
                onChange={(e) => handleSelect(e.target.value)}
                placeholder="Type your answer here..."
                className="w-full bg-bg-card border border-primary/30 rounded-2xl px-4 py-3 min-h-[80px] resize-y focus:outline-none focus:border-accent"
                disabled={isLoading}
              />
            )
            : currentQuestion.type === "slider"
            ? (
              <>
                <div className="flex items-center mb-2">
                  <span className="text-xs text-muted w-20">Low</span>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={selectedAnswer ? parseInt(selectedAnswer as string) : 3}
                    onChange={(e) => handleSelect(e.target.value)}
                    className="w-full accent-accent h-2"
                    disabled={isLoading}
                  />
                  <span className="text-xs text-muted w-20 text-right">High</span>
                </div>
                <div className="flex justify-between text-xs text-muted">
                  <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span>
                </div>
              </>
            )
            : currentQuestion.type === "rank" && currentQuestion.options
            ? currentQuestion.options.map((option, index) => (
                <button
                  key={index}
                  value={option}
                  onClick={() => handleSelect(option)}
                  className={`w-full text-left rounded-full border-2 border-primary/30 px-6 py-3 transition-all duration-200 ${
                    selectedAnswer === option
                      ? "border-accent bg-accent/10"
                      : "hover:border-accent hover:bg-accent/5"
                  }`}
                >
                  {option}
                </button>
              ))
            : null}
        </div>

        {/* AI thinking indicator */}
        {showAIMessage && !isLoading && (
          <p className="text-muted text-sm italic mb-6">AI is thinking...</p>
        )}

        {/* Continue button */}
        {!isLoading && (
          <button
            onClick={() => {
              if (selectedAnswer !== null) {
                setIsLoading(true);
                setShowAIMessage(true);
              }
            }}
            disabled={selectedAnswer === null}
            className={`w-full bg-primary text-white rounded-full px-8 py-3 transition-all duration-300 hover:bg-primary-dark ${
              selectedAnswer === null ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            Continue
          </button>
        )}
      </div>
    </div>
  );
}
