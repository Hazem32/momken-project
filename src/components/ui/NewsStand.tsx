import { useState } from "react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
} from "./Pagination";

type NewsItem = {
  image: string;
  title: string;
  subtitle: string;
  
};

type NewsStandProps = {
  items: NewsItem[];
  SectionTitle: string;
  subtitle2: string;
  
};

export default function NewsStand({
  items,
  SectionTitle,
  subtitle2,
  
}: NewsStandProps) {
  const itemsPerPage = 10;
  const totalPages = Math.ceil(items.length / itemsPerPage);

  const [currentPage, setCurrentPage] = useState(1);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = items.slice(startIndex, startIndex + itemsPerPage);

  return (
    <>
      <h1 className="text-amber-500 text-center mt-10 text-[40px]">
        {SectionTitle}
      </h1>

      <div className="flex justify-center mb-10">
        <div dir="rtl" className="w-[70%] mx-auto">
          {currentItems.map((item, index) => (
            <div
              key={index}
              className="flex flex-row items-start py-4"
            >
              <div className="w-[25%]">
                <img
                  src={item.image}
                  alt=""
                  className="w-60 object-cover border-l pl-4"
                />
              </div>
              <div className="flex flex-col w-[70%] text-justify">
                <h3 className="text-[22px] text-[#4a4c70] font-bold mb-2">
                  {item.title}
                </h3>
                <p className="text-[16px] text-[#777777] leading-relaxed">
                  {subtitle2}
                </p>
                <p className="text-[16px] text-[#777777] leading-relaxed break-words">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
{/* 
      <Pagination className="mb-10">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              onClick={() =>
                currentPage > 1 && setCurrentPage(currentPage - 1)
              }
            />
          </PaginationItem>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <PaginationItem key={page}>
              <PaginationLink
                isActive={page === currentPage}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </PaginationLink>
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationNext
              onClick={() =>
                currentPage < totalPages && setCurrentPage(currentPage + 1)
              }
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination> */}
    </>
  );
}
