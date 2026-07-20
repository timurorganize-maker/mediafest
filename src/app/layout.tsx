import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "МЕДИА ФЕСТ — фестиваль медиа в школе №71, Казань",
  description:
    "Медиа Фест — школьный фестиваль медиа в Казани. Лектории и мастер-классы от дизайнеров Казани, съёмка интервью, видеопродакшн. Регистрация открыта.",
  metadataBase: new URL("https://mediafest.vercel.app"),
  openGraph: {
    title: "МЕДИА ФЕСТ",
    description:
      "Фестиваль медиа в школе №71, Казань. Лектории, мастер-классы, съёмка интервью.",
    type: "website",
    locale: "ru_RU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#0b0d2e] text-white">
        {children}
      </body>
    </html>
  );
}
