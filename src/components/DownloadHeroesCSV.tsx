"use client";

import { useContext } from "react";
import { SelectedHeroesContext } from "./SelectedHeroesProvider";
import { useTranslations } from "next-intl";
import { Btn } from "@/ui/Btn";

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
    console.log("IDS :", selectedHeroes);
  }

  return selectedHeroes.length ? (
    <>
      <Btn btnText={t("load")} onClickFunc={handleDownloadCsv} />

      <Btn btnText={t("clear")} onClickFunc={cleanHeroesFunc} />
    </>
  ) : null;
};
