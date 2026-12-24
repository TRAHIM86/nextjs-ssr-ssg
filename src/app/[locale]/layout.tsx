// обязательный провайдер для передачи переводов в компоненты
import { NextIntlClientProvider } from "next-intl";

// обязательные серверные функции:
// getMessages - зазружает словарь на сервере
// setRequestLocale - для коррект работы стат генерации языка
import { getMessages, setRequestLocale } from "next-intl/server";

// наши роутинг и локаль/
import { routingIntl } from "../../../i18n/routing";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Search } from "@/components/Search";
import { SelectedHeroesProvider } from "@/components/SelectedHeroesProvider";
import { Suspense } from "react";

// получить список языков. generateStateParams - зарезервированне
// название - запускается автоматом. может лежать ТОЛЬКО в
// layout.tsx или в page.tsx. В других некст не запустит!!
export function generateStaticParams() {
  return routingIntl.locales.map((locale) => ({ locale }));
}

// Строка отключает показ пустой оболочки до получения УРЛ
// не ждет params и/или searchParams и не падает в ошибку.
// второй вариант оборачивать в <Suspense>. Начиная с next 16.3!!!
// Т.е. читает сначала  из адреса нужные данные, а ПОТОМ
// загружает переводы и отдает готовый результт
export const instant = false;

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
      <div className="flex-1">
        <Suspense fallback={null}>
          <Search />
        </Suspense>

        <SelectedHeroesProvider>{children}</SelectedHeroesProvider>
      </div>

      <Footer />
    </NextIntlClientProvider>
  );
}
