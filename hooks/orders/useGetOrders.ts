"use client";

import { fetchOrdersTableData } from "@/services/orders"
import { useQuery } from "@tanstack/react-query"
import { useSearchParams } from "next/navigation"
import toast from "react-hot-toast"

export const useGetOrders = () => {

  const searchParams = useSearchParams();

  const {
    isLoading,
    error,
    data,
  } = useQuery({
    queryKey: ['orders-list', searchParams.toString()],
    queryFn: () => fetchOrdersTableData(searchParams.toString()), // I intended to send it as a string to use it directly within the end point.
    throwOnError: () => {
      toast.error("Failed to fetch the orders")
      return false
    },
  })

  return { isLoading, error, ordersList: data?.data || [], noOfPages: data?.noOfPages, totalCount: data?.total }
}