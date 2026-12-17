"use client";

import { activePage, paginationBlock, unActivePage } from "@/styles/style";
import { useParams } from "next/navigation";
import { useRouter } from "../../i18n/navigation";

export const Pagination = ({ count }: { count: number }) => {
  // клиенсткая навигация из i18n
  const navigate = useRouter();

  // создать массив индексов из переданного числа
  const arrRange = Array.from({ length: count }, (_, ind) => ind + 1);

  const params = useParams();
  const currentPage = Number(params.pageId) || 1;

  // сменить тек страницу пагинации
  function changePage(num: number) {
    navigate.push(`/${num}`);
  }

  return (
    <div className={paginationBlock}>
      {arrRange.map((numPage) => {
        return (
          <div
            className={numPage === currentPage ? activePage : unActivePage}
            key={numPage}
            onClick={() => changePage(numPage)}
          >
            {numPage}
          </div>
        );
      })}
    </div>
  );
};
