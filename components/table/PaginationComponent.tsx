"use client"

import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import React, { useEffect } from 'react'
import { useSearchParamsUtils } from '@/hooks/global/useSearchParamsUtils';


interface IPaginationComponentProps {
  totalCount: number;
  noOfPages: number;
}

const PaginationComponent = ({ totalCount, noOfPages }: IPaginationComponentProps) => {

  // Hooks------------------------------------------
  const { updateSearchParams, getSearchParam } = useSearchParamsUtils();

  const currentPage = Number(getSearchParam("page"));
  const pageSize = Number(getSearchParam("pageSize"));

  // Functions--------------------------------------
  const handleChangePage = (page: number) => {
    if (page < 1 || page > noOfPages) return;
    updateSearchParams({
      page: page
    })
  }

  const handlePageSizeChange = (size: number) => {
    updateSearchParams({
      pageSize: size,
      page: 1 // Reset to first page when changing page size
    })
  };

  // Set page and pageSize search params if they are not found at initial load
  useEffect(() => {
    if (!currentPage || !pageSize) {
      updateSearchParams({
        page: 1,
        pageSize: 10
      })
    }
  }, [currentPage, pageSize, updateSearchParams])

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 my-4 w-full max-w-[90vw] md:w-custom-md  md:max-w-custom-md">
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-700">
          Showing {(currentPage - 1) * pageSize + 1} to{' '}
          {Math.min(currentPage * pageSize, totalCount)} of {totalCount}
        </span>
        <select
          className="border rounded-md px-2 py-1 text-sm"
          value={pageSize}
          onChange={(e) => handlePageSizeChange(Number(e.target.value))}
        >
          {[5, 10, 15].map((limit) => (
            <option key={limit} value={limit}>
              {limit} per page
            </option>
          ))}
        </select>
      </div>

      <div className="flex gap-2">
        <button
          className="px-3 py-1 border rounded-md disabled:opacity-50"
          onClick={() => handleChangePage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          <FiChevronLeft />
        </button>
        <span className="px-4 py-1 text-sm">
          Page {currentPage} of {noOfPages}
        </span>
        <button
          className="px-3 py-1 border rounded-md disabled:opacity-50"
          onClick={() => handleChangePage(currentPage + 1)}
          disabled={currentPage === noOfPages}
        >
          <FiChevronRight />
        </button>
      </div>
    </div>
  )
}

export default PaginationComponent