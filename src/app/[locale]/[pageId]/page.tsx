// согласно задания 9 "Первоначальная загрузка

import { Requests } from "@/requests";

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
  console.log("pageId :", pageId);

  // строка поиска и id героя из search (или дефолтные)
  const { search = "", heroId = null } = await searchParams;

  const numPage = Number(pageId || "1");
  console.log("numPage :", numPage);

  const searhData = await Requests.getAllSearchHeroes(search, numPage);
  //console.log("searhData :", searhData);

  // количество страниц для рендер пагинации

  if (!searhData) return;
  <div>{`NOT HEROES DATA`}</div>;

  return (
    <section>
      <div>
        {searhData.heroArr.map((hero, index) => (
          <div key={index}>{hero.name}</div>
        ))}
      </div>
    </section>
  );
}
