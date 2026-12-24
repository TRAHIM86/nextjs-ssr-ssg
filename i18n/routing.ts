// настройка языкового роутинга. Здесь en/ru

import { defineRouting } from "next-intl/routing";

// согласно таска 2.1 использование next-intl с 2 языками

// список поддерживаемых языков + дефолтный
export const routingIntl = defineRouting({
  locales: ["en", "ru"],
  defaultLocale: "en",
});

// тип локали - только значение из кортежа языков ("en" | "ru")
export type Locale = (typeof routingIntl.locales)[number];
