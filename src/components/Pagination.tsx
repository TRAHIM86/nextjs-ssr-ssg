"use client";

import { activePage, btn, paginationBlock, unActivePage } from "@/styles/style";
import { useParams, useSearchParams } from "next/navigation";
import { Link } from "../../i18n/navigation";

export const Pagination = ({ count }: { count: number }) => {
  // создать массив индексов из переданного числа
  const arrRange = Array.from({ length: count }, (_, ind) => ind + 1);

  const params = useParams();
  const searchParams = useSearchParams();
  const searchValue = searchParams.get("search");
  const currentPage = Number(params.pageId) || 1;

  // объект URLSearchParams - для автоматической склейки
  // search query в URL. Сам клеит параметры через &.
  // + можно убирать пустые (не будет search=)
  const urlSearchParams = new URLSearchParams();

  if (searchValue) {
    urlSearchParams.set("search", searchValue);
  }

  return (
    <div className={paginationBlock}>
      {arrRange.map((numPage) => {
        return (
          <Link
            className={`${numPage === currentPage ? activePage : unActivePage}`}
            key={numPage}
            href={`/${numPage}/?${urlSearchParams.toString()}`}
          >
            {numPage}
          </Link>
        );
      })}
    </div>
  );
};
