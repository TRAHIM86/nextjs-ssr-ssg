"use client";

import { useLocale, useTranslations } from "next-intl";

// импорт наших INTL хуков.
// useRouter - для перехода КЛИЕНСТКИЙ (router.replace)
// usePathname - возрат тек пути БЕЗ языка (локали)
import { useRouter, usePathname, Link } from "../../in18n/navigation";

// возможные языки для перевода кнопки
const LANGS = { en: "EN", ru: "RU" };

export const Nav = () => {
  // получить группу словааря
  const t = useTranslations("Navigation");

  // тек яз
  const locale = useLocale();

  // роутер intl  КЛИЕНТСКИЙ
  const router = useRouter();

  // текущий путь БЕЗ локали
  const patname = usePathname();

  return (
    <nav>
      <Link href="/">{t("home")}</Link>
      <Link href="/about">{t("about")}</Link>
    </nav>
  );
};
