"use client";

import { Question, ResultType } from "../data/questions";
import ProgressBar from "./ProgressBar";

interface QuestionCardProps {
  question: Question;
  totalQuestions: number;
  onAnswer: (type: ResultType) => void;
  onBack: () => void;
  canGoBack: boolean;
}

export default function QuestionCard({
  question,
  totalQuestions,
  onAnswer,
  onBack,
  canGoBack,
}: QuestionCardProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <div className="px-5 pt-8 pb-4">
        <div className="flex items-center gap-3 mb-5">
          {canGoBack && (
            <button
              onClick={onBack}
              className="flex items-center justify-center w-9 h-9 rounded-xl bg-gray-100 text-gray-500 hover:bg-gray-200 active:scale-95 transition-all"
              aria-label="前の質問に戻る"
            >
              ←
            </button>
          )}
          <div className="flex-1">
            <ProgressBar current={question.id} total={totalQuestions} />
          </div>
        </div>
      </div>

      {/* Question */}
      <div className="flex-1 px-5 flex flex-col justify-center">
        <div className="mb-8">
          <div className="inline-flex items-center gap-1.5 mb-4 px-3 py-1 rounded-full bg-violet-50 border border-violet-100">
            <span className="text-xs font-bold text-violet-500">Q{question.id}</span>
          </div>
          <h2 className="text-xl font-bold text-gray-900 leading-snug">
            {question.text}
          </h2>
        </div>

        {/* Options */}
        <div className="flex flex-col gap-3">
          {question.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => onAnswer(option.type)}
              className="w-full text-left px-5 py-4 rounded-2xl border-2 border-gray-100 bg-white hover:border-violet-300 hover:bg-violet-50 active:scale-98 active:bg-violet-100 transition-all duration-150 group"
            >
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0 w-7 h-7 rounded-full border-2 border-gray-200 group-hover:border-violet-400 flex items-center justify-center text-xs font-bold text-gray-400 group-hover:text-violet-500 transition-colors">
                  {String.fromCharCode(65 + idx)}
                </div>
                <span className="text-base font-medium text-gray-800 group-hover:text-gray-900">
                  {option.label}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="h-8" />
    </div>
  );
}
