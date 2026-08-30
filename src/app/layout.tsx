import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/i18n/LanguageContext";

export const metadata: Metadata = {
  title: "KisanSetu | Smart Procurement Coordination for Farmers",
  description:
    "Book procurement slots, get digital tokens, track the live queue, and follow your produce and payment status.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-ks-bg text-ks-text">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
