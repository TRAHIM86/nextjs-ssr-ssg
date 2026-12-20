"use client";
import { heroItem } from "@/styles/style";
//клиентски, т.к. на каждом элементе будут онклики и чекбоксы

import { Hero } from "@/types";
import { useParams } from "next/navigation";
import { useRouter } from "../../i18n/navigation";
import { useContext } from "react";
import { SelectedHeroesContext } from "./SelectedHeroesProvider";

export const HeroItem = ({
  hero,
  searchStr,
}: {
  hero: Hero;
  searchStr: string;
}) => {
  // для переходв
  const router = useRouter();

  // параметры из УРЛа
  const params = useParams();

  const currentPage = params.pageId || 1;

  // вытянуть id героя из его данных (пример 'https://swapi.dev/api/people/1/')
  const heroId = hero.url.split("/").filter(Boolean).pop() || "";

  // search параметры через новый URLSearchParams
  // создает объект с параметрами ключ-значение
  // сам склеит параметры в одну строку
  function handleHeroClick() {
    const searchParams = new URLSearchParams();

    searchParams.set("heroId", heroId);

    if (searchStr !== "") {
      searchParams.set("search", searchStr);
    }

    router.push(`/${currentPage}?${searchParams.toString()}`);
  }

  // в данном компненте через контект вытягиваем ТОЛЬКО функцию
  // для добавления / удаления в список id героя для скачивания
  // + сам список выбранных id героев ДЛЯ ЧЕКБОКСОВ (checked)
  const { selectedHeroes, toggleHeroFunc } = useContext(SelectedHeroesContext);

  return (
    <div
      className={heroItem}
      onClick={() => {
        handleHeroClick();
      }}
    >
      <div>{hero.name}</div>
      <input
        type="checkbox"
        checked={selectedHeroes.some((h) => h.name === hero.name)}
        onChange={() => toggleHeroFunc(hero)}
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
};
