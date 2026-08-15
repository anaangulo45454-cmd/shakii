import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Genesis Warriors",
  description: "A cinematic Web3 warrior universe.",
  openGraph: {
    title: "Genesis Warriors",
    description: "A cinematic Web3 warrior universe.",
    type: "website"
  }
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}