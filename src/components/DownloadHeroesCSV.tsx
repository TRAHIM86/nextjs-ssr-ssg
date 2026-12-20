"use client";

import { useContext } from "react";
import { SelectedHeroesContext } from "./SelectedHeroesProvider";
import { useTranslations } from "next-intl";

// серверная кнопка - согласно таска 8.1 - будет отдвать
// в СЕРВЕРНУЮ . функцию список id героев. (в отличие от
// серверного компонента, серверную функцию можно вызывать
// на клиенте) Далее функция вернет готовую строку CSV-файла
// для формиорования тут на клиенте файла Blob и ссылки на скачивание
export const DownloadHeroesCSV = () => {
  // в данном компненте через контект вытягиваем ТОЛЬКО
  // список выбранных ids героев и функцию очистки
  const { selectedIds, cleanHeroesFunc } = useContext(SelectedHeroesContext);

  const t = useTranslations("DownloadHeroes");

  return selectedIds.length ? (
    <>
      <button
        onClick={() => {
          console.log("IDS :", selectedIds);
        }}
      >
        {t("load")}
      </button>
      <button onClick={cleanHeroesFunc}>{t("clear")}</button>
    </>
  ) : null;
};
