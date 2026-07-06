import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CabinetOS",
  description: "Design your cupboard in minutes and get a usable cutting list.",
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
