import { PeopleResponse } from "@/types";
import { HeroItem } from "./HeroItem";
import { heroList } from "@/styles/style";

// серверный компонет. Принимает только список героев и
// рендерит их.
export const HeroList = ({
  heroes,
  searchStr,
}: {
  heroes: PeopleResponse;
  searchStr: string;
}) => {
  return (
    <div className={heroList}>
      {heroes?.heroArr.map((hero, index) => (
        <HeroItem hero={hero} key={index} searchStr={searchStr} />
      ))}
    </div>
  );
};
