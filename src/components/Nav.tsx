"use client";

import { Btn } from "@/ui/Btn";
import { useLocale, useTranslations } from "next-intl";

// импорт наших INTL хуков.
// useRouter - для перехода КЛИЕНСТКИЙ (router.replace)
// usePathname - возрат тек пути БЕЗ языка (локали)
import { useRouter, usePathname, Link } from "../../i18n/navigation";
import { nav } from "@/styles/style";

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

  // функция переключения локали (клик на язык)
  function changeLocale() {
    router.replace(patname, { locale: locale === "en" ? "ru" : "en" });
  }

  return (
    <nav className={nav}>
      <Link href="/1">{t("home")}</Link>
      <Link href="/about">{t("about")}</Link>
      <Btn
        btnText={locale === "en" ? LANGS.ru : LANGS.en}
        onClickFunc={changeLocale}
      ></Btn>
    </nav>
  );
};
