"use client";

import { useContext } from "react";
import { SelectedHeroesContext } from "./SelectedHeroesProvider";
import { useTranslations } from "next-intl";
import { Btn } from "@/ui/Btn";
import { downloadCsvAction } from "@/actions/downloadCsvHeroes";

// серверная кнопка - согласно таска 8.1 - будет отдвать
// в СЕРВЕРНУЮ . функцию список id героев. (в отличие от
// серверного компонента, серверную функцию можно вызывать
// на клиенте) Далее функция вернет готовую строку CSV-файла
// для формиорования тут на клиенте файла Blob и ссылки на скачивание
export const DownloadHeroesCSV = () => {
  // в данном компненте через контект вытягиваем ТОЛЬКО
  // список выбранных ids героев и функцию очистки
  const { selectedHeroes, cleanHeroesFunc } = useContext(SelectedHeroesContext);

  const t = useTranslations("DownloadHeroes");

  // функция для скачивания csv

  async function handleDownloadCsv() {
    // получить данные скачиваемых героев как строку
    const csvData = await downloadCsvAction(selectedHeroes);

    // Превращаем строку в объект Blob (аналог файла в памяти браузера)
    const blob = new Blob([csvData], { type: "text/csv;charset=utf-8;" });

    // создать невидимую ссыль для скачивания
    const linkLoad = document.createElement("a");

    // временный URL, который указывает на наш Blob-объект, в памяти
    // браузера. Cсылка существует только пока открыта текущая вкладка.
    linkLoad.href = URL.createObjectURL(blob);

    // атрибут download - при клике не открвает, а скачивает файл
    // + создать имя скачиваемого файла
    linkLoad.download = `${selectedHeroes.length}_items_heroes.csv`;

    // программно кликаем сами
    linkLoad.click();

    // удалить ссылки со страницы
    linkLoad.remove();

    // чистим мусор в памяти
    URL.revokeObjectURL(linkLoad.href);
  }

  return selectedHeroes.length ? (
    <>
      <Btn btnText={t("load")} onClickFunc={handleDownloadCsv} />

      <Btn btnText={t("clear")} onClickFunc={cleanHeroesFunc} />
    </>
  ) : null;
};
