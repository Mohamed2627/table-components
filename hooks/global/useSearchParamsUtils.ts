"use client";

import { useCallback } from "react";
import { useSearchParams, usePathname, useRouter } from "next/navigation";

type ParamsObject = Record<string, string | number | boolean | undefined | null>;

export function useSearchParamsUtils() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  //This function update search params & replace the current URL
  // To delete a search param, pass null or undefined as its value
  // To add a new search param, pass its key and value
  // To update an existing search param, pass its key and new value
  const updateSearchParams = useCallback((newParams: ParamsObject) => {
    const currentParams = new URLSearchParams(searchParams);

    Object.entries(newParams).forEach(([key, value]) => {
      if (value === null || value === undefined) {
        currentParams.delete(key);
      } else {
        currentParams.set(key, String(value));
      }
    });

    router.replace(`${pathname}?${currentParams.toString()}`, { scroll: false });
  },
    [searchParams, pathname, router]
  );

  // Get a specific search param by its key
  // Returns null if the param does not exist
  const getSearchParam = useCallback((key: string) => {
    return searchParams.get(key) || null;
  }, [searchParams]);

  return { updateSearchParams, getSearchParam };
}
