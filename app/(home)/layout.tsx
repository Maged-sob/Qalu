import type { Metadata } from "next";
import "../globals.css";
import "../mobile-navigation.css";

export const metadata: Metadata = {
  title: "Qalu — Wisdom travels further",
  description: "A global community for proverbs, sayings, and cultural wisdom."
};

export default function HomeRootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <body>{children}</body>
    </html>
  );
}
