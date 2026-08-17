import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "FinFam — AI Family Wealth & Finance Management Platform",
  description:
    "Collaboratively manage household income, expenses, shared wallets, savings goals, bills, and investments with 24/7 AI financial coaching.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#090D16] text-[#F8FAFC] antialiased min-h-screen">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
