import { ReactNode } from "react";
import type { Metadata } from "next";
import "../styles/index.css";

// зарезервированная переменная metadata. Next автоматически формирует
// <head> с тегами внутри и применяет на каждой странице
export const metadata: Metadata = {
  title: "Next.js SSR & SSG",
  description: "App on nextJS",
};

// корневой файл в nextJS
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
