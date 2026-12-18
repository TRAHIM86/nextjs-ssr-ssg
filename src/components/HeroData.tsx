import { heroDataBlock } from "@/styles/style";
import { Hero } from "@/types";
import { getTranslations } from "next-intl/server";

// сервеный согласно таска 9.2
export const HeroData = async ({
  heroData,
  //currentPage,
  //searchStr,
}: {
  heroData: Hero | null;
  //currentPage?: string;
  //searchStr?: string;
}) => {
  const t = await getTranslations("HeroData");

  return (
    <div className={heroDataBlock}>
      <div className="text-xl">Name : {heroData?.name}</div>
      <div className="text-xl">Gender : {heroData?.gender}</div>
      <div className="text-xl">Birth year : {heroData?.birth_year}</div>
      <div className="text-xl">Height : {heroData?.height}</div>
    </div>
  );
};
