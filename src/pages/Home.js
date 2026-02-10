import { useState, useEffect, useRef } from "react";
import { useProducts } from "../hooks/useProducts";
import { useDebounce } from "../hooks/useDebounce";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import SortSelect from "../components/SortDropdown";
import Loader from "../components/Loader";
import ProductModal from "../components/ProductModal";

export default function App() {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");
  const debouncedSearch = useDebounce(search);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isLoading,
    isError,
    isFetchingNextPage,
  } = useProducts(debouncedSearch);

  const observerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && hasNextPage) fetchNextPage();
    });
    if (observerRef.current) observer.observe(observerRef.current);
  }, [hasNextPage]);

  if (isLoading) return <Loader />;
  if (isError) return <p>Error loading products</p>;

  let products = data?.pages.flatMap((p) => p.products) || [];

  if (sortBy === "price") products.sort((a, b) => a.price - b.price);
  if (sortBy === "title")
    products.sort((a, b) => a.title.localeCompare(b.title));

  return (
    <div className="container">
      <header className="header">
        <div className="logo">My Shopping</div>

        <div className="controls">
          <SearchBar value={search} onChange={setSearch} />
          <SortSelect onSort={setSortBy} />
        </div>
      </header>

      <div className="grid top">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} onClick={setSelectedProduct} />
        ))}
      </div>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
      <div ref={observerRef}></div>
      {isFetchingNextPage && (
        <div className="bottom-loader">
          <div className="spinner"></div>
          <p>Loading more products...</p>
        </div>
      )}
    </div>
  );
}
