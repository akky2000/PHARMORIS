// app/layout.tsx
import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "PHARMORIS Dashboard",
  description: "Pharmaceutical intelligence dashboard with analytics and insights",
  keywords: ["pharma dashboard", "analytics", "healthcare UI", "SaaS dashboard"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#0A0A0B] text-gray-200`}>
        {children}
      </body>
    </html>
  );
}