import { heroDataBlock } from "@/styles/style";
import { Hero } from "@/types";
import { Btn } from "@/ui/Btn";
import { getTranslations } from "next-intl/server";
import { Link } from "../../i18n/navigation";

// сервеный согласно таска 9.2
export const HeroData = async ({
  heroData,
  currentPage,
  searchStr,
}: {
  heroData: Hero | null;
  currentPage?: string;
  searchStr?: string;
}) => {
  const t = await getTranslations("HeroData");

  console.log("searchStr :", searchStr);

  return (
    <div className={heroDataBlock}>
      <div className="text-xl">Name : {heroData?.name}</div>
      <div className="text-xl">Gender : {heroData?.gender}</div>
      <div className="text-xl">Birth year : {heroData?.birth_year}</div>
      <div className="text-xl">Height : {heroData?.height}</div>
      <Link
        href={{
          pathname: `/${currentPage}`,
          query: searchStr ? { search: searchStr } : undefined,
        }}
      >
        <Btn btnText={t("hideHero")}></Btn>
      </Link>
    </div>
  );
};
