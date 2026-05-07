import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EskrimKuy Admin",
  description: "Admin Panel EskrimKuy - Manajemen Toko Es Krim",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full antialiased">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="h-full">{children}</body>
    </html>
  );
}
