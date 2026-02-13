import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { TransitionProvider } from "@/components/transitions";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Hands of Sympathy | Mental Health Support",
  description:
    "A service focusing on delivering targeted interventions to support individuals who have mental health concerns. Compassionate, evidence-based care.",
  keywords: [
    "mental health",
    "therapy",
    "CBT",
    "counseling",
    "anxiety",
    "depression",
    "PTSD",
    "neurodevelopmental assessments",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} font-sans antialiased`}>
        <TransitionProvider>{children}</TransitionProvider>
      </body>
    </html>
  );
}
