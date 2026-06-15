"use client";

interface StartScreenProps {
  onStart: () => void;
}

export default function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-5 py-12 bg-white">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 opacity-60 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-gradient-to-tr from-violet-100 to-cyan-100 opacity-60 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-md w-full flex flex-col items-center text-center">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-50 to-violet-50 border border-blue-100 text-sm font-medium text-violet-600">
          <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
          イベント限定
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-900 leading-tight mb-3 tracking-tight">
          AI時代の
          <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
            価値発揮タイプ
          </span>
          診断
        </h1>

        {/* Subtitle */}
        <p className="text-lg text-gray-500 mb-8 font-medium">
          あなたは組織でどんな価値を生み出すタイプ？
        </p>

        {/* Type preview cards */}
        <div className="grid grid-cols-2 gap-3 w-full mb-8">
          {[
            { emoji: "🔧", name: "クラフトマン型", color: "from-indigo-50 to-blue-50 border-indigo-100" },
            { emoji: "🔍", name: "プロダクト探偵型", color: "from-violet-50 to-purple-50 border-violet-100" },
            { emoji: "🚀", name: "開拓者型", color: "from-sky-50 to-cyan-50 border-sky-100" },
            { emoji: "🎯", name: "指揮官型", color: "from-emerald-50 to-green-50 border-emerald-100" },
          ].map((t) => (
            <div
              key={t.name}
              className={`bg-gradient-to-br ${t.color} border rounded-xl p-3 text-left`}
            >
              <div className="text-2xl mb-1">{t.emoji}</div>
              <div className="text-xs font-semibold text-gray-700">{t.name}</div>
            </div>
          ))}
        </div>

        {/* Description */}
        <p className="text-sm text-gray-500 mb-8 leading-relaxed">
          全7問・約30秒で、あなたの強みと
          <br />
          相性の良い働き方がわかります。
        </p>

        {/* CTA Button */}
        <button
          onClick={onStart}
          className="w-full py-4 px-8 bg-gradient-to-r from-blue-600 to-violet-600 text-white font-bold text-lg rounded-2xl shadow-lg shadow-blue-200 hover:shadow-xl hover:shadow-blue-300 active:scale-95 transition-all duration-200"
        >
          診断をはじめる →
        </button>

        <p className="mt-4 text-xs text-gray-400">
          所要時間：約30秒
        </p>
      </div>
    </div>
  );
}
