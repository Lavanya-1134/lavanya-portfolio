import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lavanya Portfolio",
  description: "AI & Machine Learning Engineer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}