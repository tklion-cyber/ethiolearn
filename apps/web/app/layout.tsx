import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ETHIOLEARN — A new learning landscape",
  description:
    "Explore the ETHIOLEARN public preview: a connected Ethiopian learning academy and AI study workspace."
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
