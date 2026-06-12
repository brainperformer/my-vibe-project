import type { Metadata } from "next";
import "./globals.css";
import AgentationDev from "./agentation-dev";

export const metadata: Metadata = {
  title: "Protree — 내 폴더 속 HTML 버전들을, 트리로.",
  description:
    "흩어진 HTML 프로토타입 버전들을 트리로 정리하는 차분한 작업대. 로컬에서 바로 — 업로드·로그인 없음.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full flex flex-col">
        {children}
        {process.env.NODE_ENV === "development" && <AgentationDev />}
      </body>
    </html>
  );
}
