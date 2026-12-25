import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OWLERT",
  description: "Website and API monitoring you can rely on.",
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
