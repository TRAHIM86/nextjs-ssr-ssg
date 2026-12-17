"use client";
import { Btn } from "@/ui/Btn";
import { useState } from "react";

export const Search = () => {
  const [inputValue, setInputValue] = useState("");

  // функция для инпута
  function handleInputChange(str: string) {
    setInputValue(str);
  }

  // функция для кнопки "поиск"
  function searchStr(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    console.log(inputValue);
  }

  return (
    <section>
      <form>
        <input
          value={inputValue}
          onChange={(e) => handleInputChange(e.target.value)}
        />
        <Btn
          btnText={`SEARCH`}
          onClickFunc={(e) => searchStr(e)}
          disabled={false}
          type="submit"
        />
      </form>
    </section>
  );
};
