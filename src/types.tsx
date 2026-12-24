export interface ChildProps {
  children?: React.ReactNode;
}

// кнопка
export interface BtnProps extends ChildProps {
  btnText?: string;
  onClickFunc?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

// тип героя
export interface Hero {
  name: string;
  gender: string;
  birth_year: string;
  height: string;
  url: string;
}

// ответ количество героев и сами герои
export interface PeopleResponse {
  countAll: number;
  heroArr: Hero[];
}

// контекст выбранных героев + функции выбора / очистки
export interface SelectedHeroesContextType {
  selectedHeroes: Hero[];
  toggleHeroFunc: (selectHero: Hero) => void;
  cleanHeroesFunc: () => void;
}
