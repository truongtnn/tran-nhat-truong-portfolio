import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Tran Nhat Truong — Frontend Developer",
  description:
    "Frontend developer experienced with React, TypeScript, and Next.js. Previously built trading and fintech interfaces at NAVITECH AI and FPT Software in Ho Chi Minh City.",
  keywords: [
    "Tran Nhat Truong",
    "Frontend Developer",
    "React",
    "TypeScript",
    "Next.js",
    "Ho Chi Minh City",
  ],
  authors: [{ name: "Tran Nhat Truong", url: "mailto:tnt040519@gmail.com" }],
  creator: "Tran Nhat Truong",
  openGraph: {
    title: "Tran Nhat Truong — Frontend Developer",
    description:
      "Frontend developer experienced with React, TypeScript, and Next.js. Trading and fintech interface work at NAVITECH AI and FPT Software.",
    type: "website",
    locale: "en_US",
    siteName: "Tran Nhat Truong",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
