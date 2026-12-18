import { Hero } from "@/types";

export const HeroItem = ({ hero, index }: { hero: Hero; index: number }) => {
  return <div key={index}>{hero.name}</div>;
};
