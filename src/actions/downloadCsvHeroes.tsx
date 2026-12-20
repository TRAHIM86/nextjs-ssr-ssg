// согласнно задания 8: CSV-файлы на стороне сервера
// серверный, т.к. вполне мог быть запрос к АПИ с
// переданным списком. Но тут нету смысла
"use server";

import { Hero } from "@/types";

// серверная функция - принимает массив id и вернет
// строку csv для файла Blob
export async function downloadCsvAction(heroArr: Hero[]) {
  // первая строка - имена стоблцов в таблице
  const headers = ["Name", "Gender", "Birth Year", "Height"].join(";");

  // данные каждого героя (4 вэлью) развернуть в строку данных
  const rows = heroArr.map((hero) =>
    [hero.name, hero.gender, hero.birth_year, hero.height].join(";"),
  );

  // склеить данные через перенос строки
  const csvContent = [headers, ...rows].join("\n");

  console.log("csvContent: ", csvContent);

  // данные для файла csv. преобразаем их в браузере выше
  return csvContent;
}
