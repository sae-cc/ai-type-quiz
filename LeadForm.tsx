"use client";

import { useState } from "react";
import { ResultType } from "../data/questions";
import { submitLeadForm, LeadFormData } from "../lib/leadCapture";

interface LeadFormProps {
  resultType: ResultType;
  answers: Record<number, ResultType>;
}

export default function LeadForm({ resultType, answers }: LeadFormProps) {
  const [formData, setFormData] = useState<LeadFormData>({
    name: "",
    email: "",
    company: "",
    jobTitle: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<LeadFormData>>({});

  const validate = (): boolean => {
    const newErrors: Partial<LeadFormData> = {};
    if (!formData.name.trim()) newErrors.name = "名前を入力してください";
    if (!formData.email.trim()) {
      newErrors.email = "メールアドレスを入力してください";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "正しいメールアドレスを入力してください";
    }
    if (!formData.company.trim()) newErrors.company = "会社名を入力してください";
    if (!formData.jobTitle.trim()) newErrors.jobTitle = "職種を入力してください";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await submitLeadForm({
        resultType,
        formData,
        answers,
        submittedAt: new Date().toISOString(),
      });
      setIsSubmitted(true);
    } catch (error) {
      console.error("送信エラー:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-8 px-4">
        <div className="text-4xl mb-3">📬</div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">
          ご登録ありがとうございます！
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed">
          後日、診断結果レポートをお送りします。
          <br />
          引き続きブースをお楽しみください。
        </p>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-base font-bold text-gray-900 mb-1">
        診断結果レポートを受け取る
      </h3>
      <p className="text-xs text-gray-500 mb-4">
        より詳しいタイプ解説と相性の良い案件情報をお送りします。
      </p>

      <div className="flex flex-col gap-3">
        {[
          { key: "name" as const, label: "お名前", placeholder: "山田 太郎", type: "text" },
          { key: "email" as const, label: "メールアドレス", placeholder: "taro@example.com", type: "email" },
          { key: "company" as const, label: "会社名", placeholder: "株式会社〇〇", type: "text" },
          { key: "jobTitle" as const, label: "職種", placeholder: "エンジニア / PM / デザイナー など", type: "text" },
        ].map(({ key, label, placeholder, type }) => (
          <div key={key}>
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              {label}
              <span className="text-red-400 ml-1">*</span>
            </label>
            <input
              type={type}
              value={formData[key]}
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, [key]: e.target.value }));
                if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
              }}
              placeholder={placeholder}
              className={`w-full px-4 py-3 rounded-xl border-2 text-sm transition-colors outline-none ${
                errors[key]
                  ? "border-red-300 focus:border-red-400 bg-red-50"
                  : "border-gray-200 focus:border-violet-400 bg-white"
              }`}
            />
            {errors[key] && (
              <p className="text-xs text-red-500 mt-1">{errors[key]}</p>
            )}
          </div>
        ))}

        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-bold text-sm shadow-md shadow-blue-100 hover:shadow-lg active:scale-95 transition-all disabled:opacity-70 disabled:cursor-not-allowed mt-1"
        >
          {isSubmitting ? "送信中..." : "レポートを受け取る"}
        </button>
      </div>
    </div>
  );
}
