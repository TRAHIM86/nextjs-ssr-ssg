// серверный компонет. Принимает только список героев и

import { PeopleResponse } from "@/types";

// рендерит их.
export const HeroList = ({ heroes }: { heroes: PeopleResponse }) => {
  return (
    <div>
      {heroes?.heroArr.map((hero, index) => (
        <div key={index}>{hero.name}</div>
      ))}
    </div>
  );
};
