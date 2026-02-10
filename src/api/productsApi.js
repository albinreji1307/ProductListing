import axios from "axios"
 
export const fetchProducts = async ({ pageParam = 0, search = "" }) => {
  const res = await axios.get(
    `https://dummyjson.com/products/search?q=${search}&limit=10&skip=${pageParam}`
  )
  return res.data
}
 