import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI時代の価値発揮タイプ診断",
  description: "あなたは組織でどんな価値を生み出すタイプ？全7問・約30秒で、あなたの強みと相性の良い働き方がわかります。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="font-sans">
        <div className="max-w-md mx-auto min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
