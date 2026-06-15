"use client";

import { useState } from "react";
import { questions } from "./data/questions";
import { calculateResult } from "./data/results";
import { ResultType } from "./data/questions";
import StartScreen from "./components/StartScreen";
import QuestionCard from "./components/QuestionCard";
import ResultScreen from "./components/ResultScreen";

type Phase = "start" | "quiz" | "loading" | "result";

export default function Home() {
  const [phase, setPhase] = useState<Phase>("start");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, ResultType>>({});
  const [resultType, setResultType] = useState<ResultType | null>(null);

  const handleStart = () => {
    setPhase("quiz");
    setCurrentIndex(0);
    setAnswers({});
    setResultType(null);
  };

  const handleAnswer = (type: ResultType) => {
    const question = questions[currentIndex];
    const newAnswers = { ...answers, [question.id]: type };
    setAnswers(newAnswers);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      setPhase("loading");
      const computed = calculateResult(newAnswers);
      setResultType(computed);
      setTimeout(() => setPhase("result"), 1800);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
    }
  };

  const handleRestart = () => {
    setPhase("start");
    setCurrentIndex(0);
    setAnswers({});
    setResultType(null);
  };

  if (phase === "start") {
    return <StartScreen onStart={handleStart} />;
  }

  if (phase === "quiz") {
    return (
      <QuestionCard
        question={questions[currentIndex]}
        totalQuestions={questions.length}
        onAnswer={handleAnswer}
        onBack={handleBack}
        canGoBack={currentIndex > 0}
      />
    );
  }

  if (phase === "loading") {
    return <LoadingScreen />;
  }

  if (phase === "result" && resultType) {
    return (
      <ResultScreen
        resultType={resultType}
        answers={answers}
        onRestart={handleRestart}
      />
    );
  }

  return null;
}

function LoadingScreen() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-5">
      <div className="text-center">
        <div className="relative w-20 h-20 mx-auto mb-6">
          <div className="absolute inset-0 rounded-full border-4 border-violet-100" />
          <div className="absolute inset-0 rounded-full border-4 border-t-violet-500 border-r-violet-500 border-b-transparent border-l-transparent animate-spin" />
          <div className="absolute inset-3 rounded-full bg-gradient-to-br from-blue-100 to-violet-100 flex items-center justify-center text-2xl">
            🔮
          </div>
        </div>
        <h2 className="text-lg font-bold text-gray-800 mb-2">診断中...</h2>
        <p className="text-sm text-gray-500">あなたのタイプを分析しています</p>

        <div className="flex justify-center gap-1.5 mt-5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-violet-300 animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
