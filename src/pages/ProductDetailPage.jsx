import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProducts } from "../services/productService";
import { useCart } from "../context/CartContext";
import { formatCurrency } from "../util/formatCurrency";
import { ShoppingCart, ArrowLeft, Shield, CheckCircle } from "lucide-react";

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getProducts();
        const found = data.find((p) => String(p.id) === String(id));
        if (!found) {
          setError("Product not found.");
        } else {
          setProduct(found);
        }
      } catch (err) {
        setError("Something went wrong. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="relative overflow-hidden bg-gray-200 rounded-xl h-80 animate-pulse" />
          <div className="space-y-4">
            <div className="h-4 w-1/4 bg-gray-200 rounded animate-pulse" />
            <div className="h-8 w-3/4 bg-gray-200 rounded animate-pulse" />
            <div className="h-6 w-1/3 bg-gray-200 rounded animate-pulse" />
            <div className="h-24 bg-gray-200 rounded animate-pulse" />
            <div className="h-10 w-full bg-gray-200 rounded animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-20 text-center">
        <p className="text-text/70 mb-6">{error}</p>
        <button
          onClick={() => navigate("/products")}
          className="px-5 py-2 bg-primary text-white rounded-lg hover:brightness-110 transition-all"
        >
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-text/60 hover:text-text mb-8 transition-colors"
      >
        <ArrowLeft size={18} aria-hidden="true" />
        Back
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="bg-section rounded-xl p-6 flex items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="w-full max-h-80 object-contain"
          />
        </div>

        <div className="space-y-5">
          <div>
            <span className="text-xs font-semibold text-primary uppercase tracking-widest">
              {product.category}
            </span>
            <h1 className="text-3xl font-bold text-text mt-1">
              {product.name}
            </h1>
          </div>

          <p className="text-3xl font-bold text-text">
            {formatCurrency(product.price)}
          </p>

          <p className="text-text/70 leading-relaxed">{product.description}</p>

          <div className="bg-section rounded-xl p-5 space-y-3 text-sm">
            <h2 className="font-semibold text-text mb-3">Specifications</h2>
            {product.processor && (
              <div className="flex justify-between text-text/80">
                <span className="text-text/50">Processor</span>
                <span>{product.processor}</span>
              </div>
            )}
            {product.ram && (
              <div className="flex justify-between text-text/80">
                <span className="text-text/50">RAM</span>
                <span>{product.ram}</span>
              </div>
            )}
            {product.storage && (
              <div className="flex justify-between text-text/80">
                <span className="text-text/50">Storage</span>
                <span>{product.storage}</span>
              </div>
            )}
            <div className="flex justify-between text-text/80">
              <span className="text-text/50">Condition</span>
              <span>{product.condition}</span>
            </div>
          </div>

          <div className="flex flex-col gap-2 text-sm text-text/70">
            <div className="flex items-center gap-2">
              <CheckCircle
                size={16}
                className="text-success shrink-0"
                aria-hidden="true"
              />
              <span>Tested and verified before listing</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield
                size={16}
                className="text-success shrink-0"
                aria-hidden="true"
              />
              <span>{product.warranty} warranty included</span>
            </div>
          </div>

          <button
            onClick={() => addToCart(product)}
            className="w-full flex items-center justify-center gap-3 bg-primary text-white py-3 rounded-xl font-semibold hover:brightness-110 transition-all active:scale-95"
          >
            <ShoppingCart size={20} aria-hidden="true" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
