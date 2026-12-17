// обязательный провайдер для передачи переводов в компоненты
import { NextIntlClientProvider } from "next-intl";

// обязательные серверные функции:
// getMessages - зазружает словарь на сервере
// setRequestLocale - для коррект работы стат генерации языка
import { getMessages, setRequestLocale } from "next-intl/server";

// обяз функция для рендера 404 при неверном языке в УРЛ
import { notFound } from "next/navigation";

// наши роутинг и локаль/
import { routingIntl } from "../../../i18n/routing";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Search } from "@/components/Search";

// получить список языков. generateStateParams - зарезервированне
// название - запускается автоматом. может лежать ТОЛЬКО в
// layout.tsx или в page.tsx. В других некст не запустит!!
export function generateStaticParams() {
  return routingIntl.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  setRequestLocale(locale);

  // если есть - получить словарь
  const messages = await getMessages();

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <Header />
      <Search />
      {children}
      <Footer />
    </NextIntlClientProvider>
  );
}
