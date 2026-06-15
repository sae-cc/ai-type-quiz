"use client";

import { useState, useEffect } from "react";
import { ResultType } from "../data/questions";
import { results } from "../data/results";
import ShareButton from "./ShareButton";
import RestartButton from "./RestartButton";
import LeadForm from "./LeadForm";

interface ResultScreenProps {
  resultType: ResultType;
  answers: Record<number, ResultType>;
  onRestart: () => void;
}

export default function ResultScreen({
  resultType,
  answers,
  onRestart,
}: ResultScreenProps) {
  const [revealed, setRevealed] = useState(false);
  const result = results[resultType];

  useEffect(() => {
    const t = setTimeout(() => setRevealed(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={`min-h-screen bg-white transition-opacity duration-700 ${revealed ? "opacity-100" : "opacity-0"}`}>
      {/* Hero Section */}
      <div className={`bg-gradient-to-br ${result.bgGradient} px-5 pt-12 pb-8`}>
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">{result.emoji}</div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/60 border border-white/80 text-xs font-semibold text-gray-500 mb-3">
            あなたのタイプ
          </div>

          <h1 className="text-3xl font-black text-gray-900 mb-2 tracking-tight">
            {result.name}
          </h1>

          <p className="text-sm font-semibold text-gray-600 leading-snug mb-4">
            {result.catchCopy}
          </p>

          <p className="text-sm text-gray-600 leading-relaxed">
            {result.description}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="px-5 py-6 flex flex-col gap-5">

        {/* Strengths */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
            <span>✨</span> 強み
          </h2>
          <div className="flex flex-wrap gap-2">
            {result.strengths.map((s) => (
              <span
                key={s}
                className="px-3 py-1.5 rounded-xl text-sm font-semibold"
                style={{ backgroundColor: `${result.accentColor}15`, color: result.accentColor }}
              >
                {s}
              </span>
            ))}
          </div>
        </section>

        {/* Work Style */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
            <span>💼</span> 相性の良い働き方
          </h2>
          <ul className="flex flex-col gap-2">
            {result.workStyle.map((w) => (
              <li key={w} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-green-400 mt-0.5 flex-shrink-0">✓</span>
                {w}
              </li>
            ))}
          </ul>
        </section>

        {/* Roles */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
            <span>🎯</span> 相性の良い案件・役割
          </h2>
          <div className="flex flex-wrap gap-2">
            {result.roles.map((r) => (
              <span
                key={r}
                className="px-3 py-1.5 rounded-xl text-sm font-medium bg-gray-50 border border-gray-200 text-gray-700"
              >
                {r}
              </span>
            ))}
          </div>
        </section>

        {/* Weaknesses */}
        <section className="bg-amber-50 rounded-2xl border border-amber-100 p-5">
          <h2 className="text-sm font-bold text-amber-600 uppercase tracking-wider mb-3 flex items-center gap-2">
            <span>⚠️</span> 苦手になりやすいこと
          </h2>
          <ul className="flex flex-col gap-2">
            {result.weaknesses.map((w) => (
              <li key={w} className="flex items-start gap-2 text-sm text-amber-900">
                <span className="flex-shrink-0 mt-0.5">・</span>
                {w}
              </li>
            ))}
          </ul>
        </section>

        {/* Staff Message */}
        <section
          className="rounded-2xl p-5 text-white"
          style={{ background: `linear-gradient(135deg, ${result.accentColor}dd, ${result.accentColor}99)` }}
        >
          <div className="text-xs font-bold uppercase tracking-wider opacity-80 mb-2 flex items-center gap-2">
            <span>💬</span> スタッフより
          </div>
          <p className="text-sm font-medium leading-relaxed">
            &ldquo;{result.staffMessage}&rdquo;
          </p>
        </section>

        {/* Share */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">
            シェアする
          </h2>
          <ShareButton result={result} />
        </section>

        {/* Lead Form */}
        <section className="bg-gradient-to-br from-blue-50 to-violet-50 rounded-2xl border border-blue-100 p-5">
          <LeadForm resultType={resultType} answers={answers} />
        </section>

        {/* Actions */}
        <div className="flex flex-col gap-3 pb-2">
          <RestartButton onRestart={onRestart} />
        </div>

        {/* Disclaimer */}
        <p className="text-center text-xs text-gray-400 pb-4 leading-relaxed">
          本診断はイベント用の簡易診断です。
          <br />
          回答傾向をもとに、価値発揮スタイルを分類しています。
        </p>
      </div>
    </div>
  );
}
