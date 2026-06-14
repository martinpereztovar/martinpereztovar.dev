import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Martín Pérez Tovar — Full Stack Developer",
  description:
    "Full Stack Developer specializing in Node.js, React and Next.js. Building real products for real clients.",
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
