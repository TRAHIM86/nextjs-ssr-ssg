"use client";
import { Btn } from "@/ui/Btn";
import { useState } from "react";
import { useRouter } from "../../i18n/navigation";
import searchActionServer from "@/actions/searchActionServer";

export const Search = () => {
  const [inputValue, setInputValue] = useState("");

  // функция для инпута
  function handleInputChange(str: string) {
    setInputValue(str);
  }

  const router = useRouter();

  // функция для кнопки "поиск"
  function searchStr(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    router.replace(`/1?search=${inputValue}`);
  }

  return (
    <section>
      <form action={searchActionServer}>
        <input
          name="search"
          value={inputValue}
          onChange={(e) => handleInputChange(e.target.value)}
        />
        <Btn btnText={`SEARCH`} disabled={false} type="submit" />
      </form>
    </section>
  );
};
