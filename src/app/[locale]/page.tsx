// setRequestLocale - останавливает чтение заголовков. При их
// компонент автоматом динамический. Не читаем заголовки, а
// использем конкретный locale.
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

import { setRequestLocale } from "next-intl/server";

export default async function PageLocale({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ search?: string; heroId?: string }>;
}) {
  const { locale } = await params;

  // не читаем заголовки, а читаем конкретную locale
  setRequestLocale(locale);

  return (
    <>
      <main>LOCALE PAGE</main>
    </>
  );
}
