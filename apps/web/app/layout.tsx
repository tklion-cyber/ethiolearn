import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ethiolearn-tau.vercel.app"),
  title: {
    default: "ETHIOLEARN — Learn with purpose. Go further.",
    template: "%s | ETHIOLEARN"
  },
  description:
    "ETHIOLEARN is a connected learning platform for Ethiopia. Explore academic pathways, a digital academy, AI-assisted study tools, a learning library, assessments, and progress insights.",
  applicationName: "ETHIOLEARN",
  keywords: [
    "ETHIOLEARN", "Ethiopian education", "online learning Ethiopia",
    "digital academy", "AI study tools", "student learning platform",
    "teacher workspace", "digital library", "university study"
  ],
  openGraph: {
    type: "website",
    url: "https://ethiolearn-tau.vercel.app",
    siteName: "ETHIOLEARN",
    title: "ETHIOLEARN — Learn with purpose. Go further.",
    description:
      "A connected learning environment for students, teachers, and learning communities in Ethiopia."
  },
  twitter: {
    card: "summary_large_image",
    title: "ETHIOLEARN — Learn with purpose. Go further.",
    description:
      "Explore academic pathways, AI-assisted study tools, a digital library, and learning insights."
  }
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
