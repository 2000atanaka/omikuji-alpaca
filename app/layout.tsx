import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "テニス運勢おみくじ",
  description: "アルパカと一緒に今日のテニス運勢を占おう！",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
