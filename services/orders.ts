import { dummyOrdersData } from "@/data";
import { delay } from "@/utils/general";

// searchParams would be like this: "page=1&pageSize=10" and we can add any other params like "sortBy=created_at&sortOrder=asc" etc.
export const fetchOrdersTableData = async (searchParams: string) => {
  try {
    await delay(2000);
    // Here we supposed to fetch data from an API endpoint using fetch or axios(preferred).
    // Ex: const response = await axiosInstance.get(`/api/orders?${searchParams}`); // That is why I receive it in this function as a string.
    // For now, we will return a mock data.
    const params = new URLSearchParams(searchParams);
    const page = Number(params.get("page")) || 1;
    const pageSize = Number(params.get("pageSize")) || 10;

    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedData = dummyOrdersData.slice(startIndex, endIndex);
    const noOfPages = Math.ceil(dummyOrdersData.length / pageSize);

    // This is a simulation of how the API response structure should look like.
    return {
      data: paginatedData,
      total: dummyOrdersData.length,
      page: page,
      pageSize: pageSize,
      noOfPages: noOfPages,
    }
  } catch (error) {
    throw new Error("Failed to fetch orders data");
  }
}
