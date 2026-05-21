import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Territory Checker",
  description:
    "Enter a customer ZIP code to see which sales rep should receive the appointment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
