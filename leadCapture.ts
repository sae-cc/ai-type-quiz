import { ResultType } from "../data/questions";

export type LeadFormData = {
  name: string;
  email: string;
  company: string;
  jobTitle: string;
};

export type SubmissionData = {
  resultType: ResultType;
  formData: LeadFormData;
  answers: Record<number, ResultType>;
  submittedAt: string;
};

export async function submitLeadForm(data: SubmissionData): Promise<void> {
  // Log for event booth data collection
  console.log("=== 診断結果レポート申込 ===");
  console.log("診断結果タイプ:", data.resultType);
  console.log("名前:", data.formData.name);
  console.log("メールアドレス:", data.formData.email);
  console.log("会社名:", data.formData.company);
  console.log("職種:", data.formData.jobTitle);
  console.log("回答内容:", data.answers);
  console.log("送信日時:", data.submittedAt);
  console.log("===========================");

  // TODO: Replace with actual API call when backend is ready
  // Example:
  // await fetch('/api/leads', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(data),
  // });

  // Simulate async operation
  await new Promise((resolve) => setTimeout(resolve, 800));
}
