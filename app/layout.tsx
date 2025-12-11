import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rich Dad Poor Dad सारांश",
  description: "रिच डैड पुअर डैड पुस्तक का संक्षिप्त सार हिंदी में।"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hi">
      <body>{children}</body>
    </html>
  );
}
