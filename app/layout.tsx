import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "企業調査レポートツール",
  description: "AIによる企業調査レポート自動生成ツール",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="bg-gray-50 min-h-screen">
        <header className="bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
            <a href="/" className="flex items-center gap-2">
              <span className="text-2xl">🔍</span>
              <span className="text-xl font-bold text-gray-800">企業調査レポートツール</span>
            </a>
            <a
              href="/reports"
              className="text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              レポート一覧 →
            </a>
          </div>
        </header>
        <main className="max-w-5xl mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
