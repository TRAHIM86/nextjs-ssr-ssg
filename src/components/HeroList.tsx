// серверный компонет. Принимает только список героев и

import { PeopleResponse } from "@/types";
import { HeroItem } from "./HeroItem";

// рендерит их.
export const HeroList = ({ heroes }: { heroes: PeopleResponse }) => {
  return (
    <div>
      {heroes?.heroArr.map((hero, index) => (
        <HeroItem hero={hero} key={index} index={index} />
      ))}
    </div>
  );
};
