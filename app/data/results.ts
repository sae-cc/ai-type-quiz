import { ResultType } from "./questions";

export type ResultData = {
  type: ResultType;
  emoji: string;
  name: string;
  catchCopy: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
  workStyle: string[];
  roles: string[];
  staffMessage: string;
  accentColor: string;
  bgGradient: string;
};

export const results: Record<ResultType, ResultData> = {
  craftsman: {
    type: "craftsman",
    emoji: "🔧",
    name: "クラフトマン型",
    catchCopy: "技術で価値を生み出す、ものづくりの中核タイプ",
    description:
      "あなたは、複雑な技術課題や品質の高い実装に強みを持つタイプです。事業貢献においても、安定したシステム、技術選定、設計力を通じて大きな価値を発揮します。",
    strengths: [
      "技術的な深掘り",
      "品質へのこだわり",
      "難易度の高い実装",
      "アーキテクチャ設計",
    ],
    weaknesses: [
      "曖昧な要件",
      "頻繁な方針変更",
      "技術以外の評価軸で判断されること",
    ],
    workStyle: [
      "技術力を正当に評価する環境",
      "専門性を活かせるプロジェクト",
      "裁量のある開発体制",
    ],
    roles: ["テックリード", "バックエンドエンジニア", "アーキテクト", "技術顧問"],
    staffMessage:
      "技術で事業を支えるタイプですね。今後はテックリードや技術顧問系の案件とも相性が良さそうです。",
    accentColor: "#4F46E5",
    bgGradient: "from-indigo-50 via-blue-50 to-slate-50",
  },
  detective: {
    type: "detective",
    emoji: "🔍",
    name: "プロダクト探偵型",
    catchCopy: "ユーザー課題を見つけ、事業のヒントを掘り当てるタイプ",
    description:
      "あなたは、ただ作るだけでなく「なぜ作るのか」「誰の課題を解くのか」を考えることが得意なタイプです。顧客理解や仮説検証を通じて、プロダクトの価値を高める役割に向いています。",
    strengths: [
      "顧客課題の発見",
      "仮説検証",
      "要件定義",
      "PM・PdMとの連携",
    ],
    weaknesses: [
      "指示されたものだけを作る環境",
      "ユーザーが見えない開発",
      "成果より作業量で評価されること",
    ],
    workStyle: [
      "事業部と近い開発組織",
      "ユーザーの反応を見ながら改善できる環境",
      "PdMやデザイナーと連携できるチーム",
    ],
    roles: [
      "フルスタックエンジニア",
      "PdM寄りエンジニア",
      "新規サービス開発",
      "UX改善プロジェクト",
    ],
    staffMessage:
      "作るだけでなく、事業やユーザー視点まで見られるタイプですね。事業会社や新規サービス系と相性が良さそうです。",
    accentColor: "#7C3AED",
    bgGradient: "from-violet-50 via-purple-50 to-fuchsia-50",
  },
  pioneer: {
    type: "pioneer",
    emoji: "🚀",
    name: "開拓者型",
    catchCopy: "AIや新技術を使って、まだない価値をつくるタイプ",
    description:
      "あなたは、新しい技術やAI活用に前向きで、試しながら形にしていくことが得意なタイプです。変化の大きい環境や、新規事業・PoC・業務改善プロジェクトで力を発揮しやすいです。",
    strengths: [
      "AI活用",
      "新技術への適応",
      "PoC",
      "変化への対応",
      "スピード感",
    ],
    weaknesses: [
      "ルールが多すぎる環境",
      "前例がないことを嫌う組織",
      "細かすぎる承認フロー",
    ],
    workStyle: [
      "AI導入に積極的な企業",
      "新規事業開発",
      "スタートアップ",
      "裁量の大きいプロジェクト",
    ],
    roles: [
      "AI活用エンジニア",
      "新規事業開発",
      "業務改善DX",
      "PoC開発",
    ],
    staffMessage:
      "AIや新技術を使って変化を起こすタイプですね。AI導入やPoC系の案件とかなり相性が良さそうです。",
    accentColor: "#0EA5E9",
    bgGradient: "from-sky-50 via-cyan-50 to-teal-50",
  },
  commander: {
    type: "commander",
    emoji: "🎯",
    name: "指揮官型",
    catchCopy: "人と組織を動かし、成果に向かって前進させるタイプ",
    description:
      "あなたは、個人で成果を出すだけでなく、チーム全体を前に進めることに強みを持つタイプです。プロジェクト推進、メンバー育成、意思決定支援など、組織的な事業貢献に向いています。",
    strengths: [
      "チーム推進",
      "プロジェクト管理",
      "メンバー育成",
      "意思決定",
      "関係者調整",
    ],
    weaknesses: [
      "目的が不明確なプロジェクト",
      "責任範囲が曖昧な環境",
      "現場の声が反映されない組織",
    ],
    workStyle: [
      "EMやPMとして動ける環境",
      "チームづくりに関われる組織",
      "裁量と責任があるポジション",
    ],
    roles: [
      "エンジニアリングマネージャー",
      "プロジェクトマネージャー",
      "スクラムマスター",
      "開発組織改善",
    ],
    staffMessage:
      "個人の技術だけでなく、チーム全体を前に進めるタイプですね。EMやPM寄りのキャリアとも相性が良さそうです。",
    accentColor: "#059669",
    bgGradient: "from-emerald-50 via-green-50 to-teal-50",
  },
};

export const tieBreakOrder: ResultType[] = [
  "pioneer",
  "detective",
  "commander",
  "craftsman",
];

export function calculateResult(
  answers: Record<number, ResultType>
): ResultType {
  const scores: Record<ResultType, number> = {
    craftsman: 0,
    detective: 0,
    pioneer: 0,
    commander: 0,
  };

  Object.values(answers).forEach((type) => {
    scores[type]++;
  });

  const maxScore = Math.max(...Object.values(scores));

  // Find all types with max score, then apply tiebreak order
  for (const type of tieBreakOrder) {
    if (scores[type] === maxScore) {
      return type;
    }
  }

  return "pioneer"; // fallback
}
