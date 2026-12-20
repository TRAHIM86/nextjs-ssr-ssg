// спец клиентский компонент-провайдер. Использует стейт
// нужен для передачи выбранных героев CSV ниже через провайдер,
// чтобы оставить дочерний HeroList серверным!

"use client";

import { Hero, SelectedHeroesContextType } from "@/types";
import { createContext, ReactNode, useState } from "react";

// контескт (список + сами функции для выбора героев скаччивания)
export const SelectedHeroesContext = createContext<SelectedHeroesContextType>({
  selectedHeroes: [],
  toggleHeroFunc: () => {},
  cleanHeroesFunc: () => {},
});

export const SelectedHeroesProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  // список выбранных героев
  const [selectedHeroes, setSelectedHeroes] = useState<Hero[]>([]);

  // если ли в стейте новый selectId. Добавить или удалить
  function toggleSelectHero(selectHero: Hero) {
    setSelectedHeroes((prev) =>
      prev.some((h) => h.name === selectHero.name)
        ? prev.filter((h) => h.name !== selectHero.name)
        : [...prev, selectHero],
    );
  }

  // функция очискти списка выбранных id героев
  function cleanSelectedHeroes() {
    setSelectedHeroes([]);
  }

  return (
    <SelectedHeroesContext.Provider
      value={{
        selectedHeroes: selectedHeroes,
        toggleHeroFunc: toggleSelectHero,
        cleanHeroesFunc: cleanSelectedHeroes,
      }}
    >
      {children}
    </SelectedHeroesContext.Provider>
  );
};
