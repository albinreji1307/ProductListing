import { useInfiniteQuery } from "@tanstack/react-query"
import { fetchProducts } from "../api/productsApi"
 
export const useProducts = (search) =>
  useInfiniteQuery({
    queryKey: ["products", search],
    queryFn: ({ pageParam = 0 }) => fetchProducts({ pageParam, search }),
    getNextPageParam: (lastPage, pages) => {
      const nextSkip = pages.length * 10
      return nextSkip < lastPage.total ? nextSkip : undefined
    },
  })