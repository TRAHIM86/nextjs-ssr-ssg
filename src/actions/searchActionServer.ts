"use server";

// спец серверный action для form. При поиске данных запрос
// делает сервер (в браузере его нет)

import { getLocale } from "next-intl/server";
// можно обычный, можно мой из i18n (не принципиально)
import { redirect } from "next/navigation";

export default async function searchActionServer(formData: FormData) {
  // текущая локаль
  const locale = await getLocale();

  // вытянуть из переданной формы данные инпута name='search'
  const searchStr = formData.get("search");

  const searchTrim = searchStr?.toString().trim();

  // если в поике строка - редирект с параметром поиска или на первую
  if (searchTrim) {
    redirect(`/${locale}/1?search=${searchStr}`);
  } else {
    redirect(`/${locale}/1`);
  }
}
