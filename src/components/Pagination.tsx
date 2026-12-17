"use client";

import { activePage, paginationBlock, unActivePage } from "@/styles/style";
import { notFound, useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export const Pagination = ({ count }: { count: number }) => {
  // клиенсткая навигация
  const navigate = useRouter();

  // создать массив индексов из переданного числа
  const arrRange = Array.from({ length: count }, (_, ind) => ind + 1);

  const params = useParams();
  const [currentPage, setCurrentPage] = useState(Number(params.pageId) || 1);
  console.log("currentPage :", currentPage);

  // если параметр не число или больше общего кол-ва страниц, то notFound
  useEffect(() => {
    if ((params.pageId && isNaN(currentPage)) || currentPage > count) {
      notFound();
    }
  });

  // сменить тек страницу пагинации
  function changePage(num: number) {
    navigate.push(`/${num}`);
    setCurrentPage(num);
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
