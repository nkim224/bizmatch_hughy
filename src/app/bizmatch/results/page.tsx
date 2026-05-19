"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { generateMockIdeas, QuizAnswers, BusinessIdea } from "@/lib/bizmatch-data";

export default function BizMatchResults() {
  const router = useRouter();

  // Answers: lazy-init directly from localStorage (runs once, no useEffect)
  const [answers, setAnswers] = useState<QuizAnswers>(() => {
    if (typeof window === "undefined") return {};
    const saved = localStorage.getItem("bizmatchAnswers");
    return saved ? JSON.parse(saved) : {};
  });

  const [ideas, setIdeas] = useState<BusinessIdea[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Generate ideas when answers are available (docs-init, no synchronously-called-in-effect state)
  // normalize ideas + loading flag whenever answers change
   
  useEffect(() => {
    if (Object.keys(answers).length === 0) return;
    const generated = generateMockIdeas(answers);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIdeas(generated);
    setIsLoading(false);
  }, [answers]);

  const handleReset = () => {
    localStorage.removeItem("bizmatchAnswers");
    router.push("/bizmatch");
  };

  const handleEnterOwnIdea = () => {
    handleReset();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-beige">
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-primary rounded-full border-t-transparent animate-spin" />
          <p className="mt-4 text-muted">Generating your ideas...</p>
        </div>
      </div>
    );
  }

  if (ideas.length === 0) {
    return (
      <div className="min-h-screen bg-bg-beige flex flex-col items-center justify-center">
        <p className="text-muted mb-4">No answers found.</p>
        <button
          onClick={handleReset}
          className="bg-primary text-white rounded-full px-8 py-3 hover:bg-primary-dark transition"
        >
          Start Over
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-beige flex flex-col items-center">
      <div className="w-full max-w-2xl p-6">
        <div className="flex items-center justify-center mb-6">
          <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center">
            ✓
          </div>
        </div>
        <h1 className="text-3xl font-bold text-primary mb-2 text-center">
          Your Business Ideas
        </h1>
        <p className="text-muted text-center mb-8">
          3 ideas matched to your answers.
        </p>
        <div className="space-y-6">
          {ideas.map((idea, index) => (
            <div key={index} className="bg-bg-card rounded-3xl border border-primary/15 overflow-hidden">
              <div className="bg-primary text-white rounded-t-3xl px-6 py-4">
                <h2 className="text-xl font-bold">{idea.title}</h2>
              </div>
              <div className="p-6">
                <p className="text-text mb-4">{idea.description}</p>
                <div className="space-y-2">
                  <p className="font-medium text-muted mb-2">Why this fits you:</p>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted">
                    {idea.whyFits.map((point, idx) => (
                      <li key={idx} className="flex">
                        <span className="block w-2 h-2 bg-primary rounded-full mt-1 mr-2" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="text-muted text-center mt-8">Not satisfied with the results?</p>
        <div className="mt-6 space-y-4">
          <button
            onClick={handleReset}
            className="w-full border border-primary text-primary rounded-full px-8 py-3 transition-all duration-300 hover:bg-primary hover:text-white"
          >
            Reset &amp; Start Over
          </button>
          <button
            onClick={handleEnterOwnIdea}
            className="w-full bg-primary text-white rounded-full px-8 py-3 transition-all duration-300 hover:bg-primary-dark"
          >
            Enter Your Own Idea
          </button>
        </div>
      </div>
    </div>
  );
}
