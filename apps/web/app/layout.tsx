import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ETHIOLEARN — Learn with clarity",
  description:
    "A connected Ethiopian learning academy and AI-powered study workspace."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
