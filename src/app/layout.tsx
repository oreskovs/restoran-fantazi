import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Пица Ресторан Фантази | Кавадарци",
  description:
    "Најдобрите пици, традиционални јадења и врвен кетеринг сервис во Кавадарци. Вкусете ја магијата на Фантази.",
  keywords: ["пица", "ресторан", "Кавадарци", "кетеринг", "Фантази", "храна"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mk" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-dark-bg text-white m-0 p-0 overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
