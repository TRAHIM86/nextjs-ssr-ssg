"use client";
import { Btn } from "@/ui/Btn";
import { useState } from "react";
import searchActionServer from "@/actions/searchActionServer";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";

export const Search = () => {
  const searchParams = useSearchParams();
  const [inputValue, setInputValue] = useState(
    searchParams.get("search") || "",
  );

  // функция для инпута
  function handleInputChange(str: string) {
    setInputValue(str);
  }

  const t = useTranslations("Search");

  return (
    <section>
      <form action={searchActionServer}>
        <input
          name="search"
          value={inputValue}
          onChange={(e) => handleInputChange(e.target.value)}
        />
        <Btn btnText={t("button")} disabled={false} type="submit" />
      </form>
    </section>
  );
};
