export type ResultType = "craftsman" | "detective" | "pioneer" | "commander";

export type Question = {
  id: number;
  text: string;
  options: {
    label: string;
    type: ResultType;
  }[];
};

export const questions: Question[] = [
  {
    id: 1,
    text: "新しいプロジェクトに入ったとき、最初に気になるのは？",
    options: [
      { label: "技術構成や設計の妥当性", type: "craftsman" },
      { label: "ユーザーや顧客の課題", type: "detective" },
      { label: "AIや新技術を使える余地", type: "pioneer" },
      { label: "チーム体制や進め方", type: "commander" },
    ],
  },
  {
    id: 2,
    text: "仕事で一番テンションが上がる瞬間は？",
    options: [
      { label: "難しい技術課題を解けたとき", type: "craftsman" },
      { label: "ユーザーの本音を発見したとき", type: "detective" },
      { label: "新しいアイデアを形にできたとき", type: "pioneer" },
      { label: "チームがうまく回り始めたとき", type: "commander" },
    ],
  },
  {
    id: 3,
    text: "AIツールとの付き合い方に近いのは？",
    options: [
      { label: "コードレビューや実装補助に使う", type: "craftsman" },
      { label: "ユーザー調査や仮説整理に使う", type: "detective" },
      { label: "まずAIで試作品を作ってみる", type: "pioneer" },
      { label: "チーム全体の生産性向上に使う", type: "commander" },
    ],
  },
  {
    id: 4,
    text: "自分が一番評価されたいポイントは？",
    options: [
      { label: "技術力", type: "craftsman" },
      { label: "課題発見力", type: "detective" },
      { label: "変化対応力", type: "pioneer" },
      { label: "推進力", type: "commander" },
    ],
  },
  {
    id: 5,
    text: "苦手な環境は？",
    options: [
      { label: "技術的な意思決定が雑な環境", type: "craftsman" },
      { label: "ユーザー不在で開発する環境", type: "detective" },
      { label: "前例主義で新しい挑戦ができない環境", type: "pioneer" },
      { label: "目的や責任範囲が曖昧な環境", type: "commander" },
    ],
  },
  {
    id: 6,
    text: "今後伸ばしたい力は？",
    options: [
      { label: "アーキテクチャや専門技術", type: "craftsman" },
      { label: "PdM的な視点や顧客理解", type: "detective" },
      { label: "AI活用や新規事業開発", type: "pioneer" },
      { label: "マネジメントや組織づくり", type: "commander" },
    ],
  },
  {
    id: 7,
    text: "あなたが組織に一番貢献できる場面は？",
    options: [
      { label: "技術的に難しい課題を解決するとき", type: "craftsman" },
      { label: "何を作るべきか整理するとき", type: "detective" },
      { label: "新しい取り組みを立ち上げるとき", type: "pioneer" },
      { label: "人やチームをまとめるとき", type: "commander" },
    ],
  },
];
