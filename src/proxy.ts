// стандартый файл proxy для перенаправления
// (напрмер с / на /en, c /about на en/about)

// спец функия - перехватчик. Проверяет и перенаправляет
// языковые маршруты
import createMiddleware from "next-intl/middleware";

// мой список разрешенных языков ('en' | 'ru')
import { routingIntl } from "../i18n/routing";

// создать перехватчик на основе моих языков
// Next автоматически запускает при каждом входе на сайт
export default createMiddleware(routingIntl);

// Зарезервированный в Next.js объект конфигурации
// ограничивает, на какие адреса должен срабатывать перехватчик
export const config = {
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
