"use client";

import { activePage, paginationBlock, unActivePage } from "@/styles/style";
import { useParams } from "next/navigation";
import { Link } from "../../i18n/navigation";

export const Pagination = ({ count }: { count: number }) => {
  // создать массив индексов из переданного числа
  const arrRange = Array.from({ length: count }, (_, ind) => ind + 1);

  const params = useParams();
  const currentPage = Number(params.pageId) || 1;

  return (
    <div className={paginationBlock}>
      {arrRange.map((numPage) => {
        return (
          <Link
            className={numPage === currentPage ? activePage : unActivePage}
            key={numPage}
            href={`/${numPage}`}
          >
            {numPage}
          </Link>
        );
      })}
    </div>
  );
};
