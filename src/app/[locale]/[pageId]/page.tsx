// согласно задания 9 "Первоначальная загрузка

import { HeroList } from "@/components/HeroList";
import { Pagination } from "@/components/Pagination";
import { Requests } from "@/requests";
import { notFound } from "next/navigation";

// страницы результатов поиска выполняется СЕРВЕРОМ"
export default async function pageIdPage({
  params,
  searchParams,
}: {
  params: Promise<{ pageId: string }>;
  searchParams: Promise<{ search?: string; heroId: string; page?: string }>;
}) {
  // номер страницы из параметров
  const { pageId } = await params;

  // строка поиска и id героя из search (или дефолтные)
  const { search = "", heroId = null } = await searchParams;

  const numPage = Number(pageId || "1");

  const searhData = await Requests.getAllSearchHeroes(search, numPage);
  console.log("data :", searhData);

  // количество страниц для рендер пагинации
  const countPages = searhData ? Math.ceil(searhData.countAll / 10) : 0;

  if (isNaN(numPage) || numPage < 1 || numPage > countPages) {
    notFound();
  }

  if (!searhData || searhData.countAll < 1)
    return <div>{`NOT HEROES DATA`}</div>;

  return (
    <section>
      <div>
        <HeroList heroes={searhData} />
        <Pagination count={countPages} />
      </div>
    </section>
  );
}
