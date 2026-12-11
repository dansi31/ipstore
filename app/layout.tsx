
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "iPStore — каталог приложений",
  description: "Каталог приложений для устройств Apple.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "iPStore"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
