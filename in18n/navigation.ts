// файл - обертка над навигацией next.

// функция создания обертки над навигацией из библиотеки,
// автоматически учитывают текущий язык
import { createNavigation } from "next-intl/navigation";

// наши настройки роутинга (список языков и дефолтный язык)
import { routingIntl } from "./routing";

// создать набор нав функций. Возвращает объект с пятью
// функциями для навигации по intl
// Link - добавляет префикс в URL /about => /en/about
// redirect - тот же СЕРВЕРНЫЙ роут, но с префиксами
// usePathname - возвращает тек путь БЕЗ языка
// useRouter - тот же КЛИЕНСТКИЙ роутинг что и в некст
// (push, replace и др) но с добавление префикса
// getPathname - полный путь с языком
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routingIntl);
