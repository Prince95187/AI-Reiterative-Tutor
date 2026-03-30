import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI Reiterative Tutor | Learn in Your Language",
  description:
    "Personalized AI-powered learning with 22 Indian languages, voice interaction, and adaptive teaching.",
  keywords: ["AI", "learning", "tutor", "Indian languages", "education"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${poppins.variable} bg-[#0a0a0f] text-[#f1f5f9] antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
