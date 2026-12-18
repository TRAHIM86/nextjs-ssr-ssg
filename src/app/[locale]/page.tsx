// setRequestLocale - останавливает чтение заголовков. При их
// компонент автоматом динамический. Не читаем заголовки, а
// использем конкретный locale.

import { setRequestLocale } from "next-intl/server";
import { routingIntl } from "../../../i18n/routing";
import { notFound } from "next/navigation";

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // не читаем заголовки, а читаем конкретную locale
  setRequestLocale(locale);

  // если язык не EN | ru отрендерить notFound. Автоматически
  // отрендерит компоент not-found из этой же папки
  if (Array.from<string>(routingIntl.locales).indexOf(locale) === -1) {
    notFound();
  }

  return <main>LOCALE PAGE</main>;
}
