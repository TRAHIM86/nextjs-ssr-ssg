// спец клиентский компонент-провайдер. Использует стейт
// нужен для передачи выбранных героев CSV ниже через провайдер,
// чтобы оставить дочерний HeroList серверным!

"use client";

import { SelectedHeroesContextType } from "@/types";
import { createContext, ReactNode, useState } from "react";

// контескт (список + сами функции для выбора героев скаччивания)
export const SelectedHeroesContext = createContext<SelectedHeroesContextType>({
  selectedIds: [],
  toggleHeroFunc: () => {},
});

export const SelectedHeroesProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  // список выбранных героев
  const [selectedIdsHeroes, setSelectedIdsHeroes] = useState<string[]>([]);

  // если ли в стейте новый selectId. Добавить или удалить
  function toggleSelectHero(selectId: string) {
    setSelectedIdsHeroes((prev) =>
      prev.includes(selectId)
        ? prev.filter((id) => id !== selectId)
        : [...prev, selectId],
    );
  }

  return (
    <SelectedHeroesContext.Provider
      value={{
        selectedIds: selectedIdsHeroes,
        toggleHeroFunc: toggleSelectHero,
      }}
    >
      {children}
    </SelectedHeroesContext.Provider>
  );
};
