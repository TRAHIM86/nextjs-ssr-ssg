// согласнно задания 8: CSV-файлы на стороне сервера
"use server";

// серверная функция - принимает массив id и вернет
// строку csv для файла Blob
export async function downloadCsvAction(heroIdsArr: string[]) {
  // первая строка - имена стоблцов в таблице
  const headers = ["Name", "Gender", "Birth Year", "Height"].join(";");
}
