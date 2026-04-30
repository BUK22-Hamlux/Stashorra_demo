import { useState, useMemo, useEffect } from "react";
import { getProducts } from "../services/productService";
import FilterSidebar from "../components/product/FilterSidebar";
import ProductCard from "../components/product/ProductCard";
import ProductSkeletonCard from "../components/product/ProductSkeletonCard";
import useDebounce from "../hooks/useDebounce";
import { SlidersHorizontal, Search } from "lucide-react";

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [priceRange, setPriceRange] = useState("All Prices");
  const [sortBy, setSortBy] = useState("Featured");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const debouncedSearch = useDebounce(searchQuery, 300);

  const loadProducts = async () => {
    setError(null);
    setLoading(true);
    setProducts([]);
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (debouncedSearch.trim()) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(debouncedSearch.toLowerCase()),
      );
    }

    if (priceRange === "Under ₦500,000") {
      result = result.filter((p) => p.price < 500000);
    } else if (priceRange === "₦500,000 - ₦1,000,000") {
      result = result.filter((p) => p.price >= 500000 && p.price <= 1000000);
    } else if (priceRange === "Over ₦1,000,000") {
      result = result.filter((p) => p.price > 1000000);
    }

    if (sortBy === "Price: Low to High") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "Price: High to Low") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [debouncedSearch, priceRange, sortBy, products]);

  let content;

  if (loading) {
    content = (
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <ProductSkeletonCard key={i} />
        ))}
      </div>
    );
  } else if (error) {
    content = (
      <div className="text-center py-20 text-text/70">
        <p className="mb-4">
          Something went wrong. Please check your connection and try again.
        </p>
        <button
          onClick={loadProducts}
          className="px-5 py-2 bg-primary text-white rounded-lg hover:brightness-110 transition-all"
        >
          Try again
        </button>
      </div>
    );
  } else if (filteredProducts.length > 0) {
    content = (
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    );
  } else {
    content = (
      <div className="text-center py-20 text-text/70">
        <p>
          No products found
          {debouncedSearch
            ? ` for "${debouncedSearch}"`
            : " matching these filters"}
          .
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-text">All Products</h1>
      </div>

      <div className="relative mb-6 max-w-md">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-text/40"
          aria-hidden="true"
        />
        <input
          type="search"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-border-main rounded-lg bg-background text-text placeholder:text-text/40 focus:outline-none focus:ring-2 focus:ring-primary"
          aria-label="Search products by name"
        />
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-64 w-full">
          <button
            type="button"
            onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
            className="lg:hidden flex items-center gap-2 bg-background border border-gray-200 text-text px-4 py-2 rounded-lg mb-4"
            aria-expanded={isMobileFilterOpen}
            aria-controls="filter-sidebar"
          >
            <SlidersHorizontal size={20} aria-hidden="true" />
            Filters
          </button>

          <div
            id="filter-sidebar"
            className={`${isMobileFilterOpen ? "block" : "hidden"} lg:block`}
          >
            <FilterSidebar
              priceRange={priceRange}
              setPriceRange={setPriceRange}
            />
          </div>
        </aside>

        <main className="flex-1">
          <div className="flex justify-end mb-6">
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="text-text bg-background border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary outline-none cursor-pointer shadow-sm"
            >
              <option>Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </div>

          {content}
        </main>
      </div>
    </div>
  );
};

export default ProductPage;
