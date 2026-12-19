// согласно задания 9 "Первоначальная загрузка

import { DownloadHeroesCSV } from "@/components/DownloadHeroesCSV";
import { HeroData } from "@/components/HeroData";
import { HeroList } from "@/components/HeroList";
import { Pagination } from "@/components/Pagination";
import { SelectedHeroesProvider } from "@/components/SelectedHeroesProvider";
import { Requests } from "@/requests";
import { heroBlock, heroSelect } from "@/styles/style";
import { MainPage } from "@/wiews/MainPage";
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

  const heroData = heroId
    ? await Requests.getHeroData(heroId.toString())
    : null;

  // количество страниц для рендер пагинации
  const countPages = searhData ? Math.ceil(searhData.countAll / 10) : 0;

  if (isNaN(numPage) || numPage < 1 || numPage > countPages) {
    notFound();
  }

  if (!searhData || searhData.countAll < 1)
    return <div>{`NOT HEROES DATA`}</div>;

  return (
    <MainPage>
      <section>
        <div className={heroBlock}>
          <SelectedHeroesProvider>
            <div className={heroSelect}>
              <HeroList heroes={searhData} searchStr={search} />
              <DownloadHeroesCSV></DownloadHeroesCSV>
            </div>
          </SelectedHeroesProvider>

          {heroId && (
            <HeroData
              heroData={heroData}
              currentPage={pageId}
              searchStr={search}
            />
          )}
        </div>
        <Pagination count={countPages} />
      </section>
    </MainPage>
  );
}
