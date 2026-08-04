import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://command-codex-task-hub.haoboye1988.chatgpt.site"),
  title: "CCommand — Codex Task Hub",
  description: "以任务而不是对话管理并行 Codex 工作流。",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    title: "CCommand — Codex Task Hub",
    description: "用任务，而不是对话，管理 Codex。",
    images: [{ url: "/og.png", width: 1536, height: 1024, alt: "Command Codex 任务中心" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body></html>;
}
