"use client";
import { heroItem } from "@/styles/style";
//клиентски, т.к. на каждом элементе будут онклики и чекбоксы

import { Hero } from "@/types";
import { useParams } from "next/navigation";
import { useRouter } from "../../i18n/navigation";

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
        onChange={() => console.log("Click!")}
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
};
