import type { Metadata, Viewport } from "next";
import { Noto_Sans, Tiny5 } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const body = Noto_Sans({
  variable: "--font-body",
  subsets: ["latin", "cyrillic"],
});

const openPixel = Tiny5({
  weight: "400",
  variable: "--font-pixel",
  subsets: ["latin", "cyrillic"],
});

const pixel = localFont({
  src: "./Minecraft.ttf",
  variable: "--font-pixel",
});

const description =
  "Приватный ванильный сервер Minecraft 26.4+ на Fabric без приватов, частых вайпов и pay-to-win. Голосовой чат, 3D-карта мира, дейстрики и единый чат с Discord и Telegram. Вход по заявке.";

export const metadata: Metadata = {
  title: "Maylan Craft — приватный ванильный сервер Minecraft",
  description,
  openGraph: {
    title: "Maylan Craft",
    description,
    locale: "ru_RU",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#48494a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${body.variable} ${pixel.variable}`}>
      <body>{children}</body>
    </html>
  );
}
