import { useState, useMemo, useEffect } from "react";
import { getProducts } from "../services/productService";
import FilterSidebar from "../components/product/FilterSidebar";
import ProductCard from "../components/Product/ProductCard";
import { SlidersHorizontal } from "lucide-react";
import ProductSkeletonCard from "../components/product/ProductSkeletonCard";

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadProducts = async () => {
    setError(null);
    setLoading(true);
    setProducts([]);
    try {
      const data = await getProducts();
      setProducts(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const [priceRange, setPriceRange] = useState("All Prices");
  const [sortBy, setSortBy] = useState("Featured");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (priceRange === "Under ₦500,000")
      result = result.filter((p) => p.price < 500000);
    else if (priceRange === "₦500,000 - ₦1,000,000")
      result = result.filter((p) => p.price >= 500000 && p.price <= 1000000);
    else if (priceRange === "Over ₦1,000,000")
      result = result.filter((p) => p.price > 1000000);

    if (sortBy === "Price: Low to High")
      result.sort((a, b) => a.price - b.price);
    if (sortBy === "Price: High to Low")
      result.sort((a, b) => b.price - a.price);

    return result;
  }, [priceRange, sortBy, products]);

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
        <p>Error: {error}</p>
        <button
          onClick={loadProducts}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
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
        No products found matching these filters.
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-text">All Products</h1>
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
              className="text-text bg-background border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer shadow-sm"
            >
              <option>Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Highest Rated</option>
            </select>
          </div>

          {content}
        </main>
      </div>
    </div>
  );
};

export default ProductPage;
