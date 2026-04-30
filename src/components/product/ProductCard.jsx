import { ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { formatCurrency } from "../../util/formatCurrency";
import Badge from "../ui/Badge";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <Link
      to={`/products/${product.id}`}
      className="group block bg-background rounded-lg shadow-md p-4 space-y-2 hover:shadow-lg transition-shadow duration-300"
    >
      <div className="relative overflow-hidden rounded-md">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={400}
          height={192}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.condition && (
          <div className="absolute top-2 left-2">
            <Badge label={product.condition} />
          </div>
        )}
      </div>

      <span className="text-xs font-medium text-primary uppercase tracking-wide">
        {product.category}
      </span>

      <h3 className="text-text text-lg font-semibold truncate">
        {product.name}
      </h3>

      <p className="text-text/60 text-sm truncate">
        {product.condition} · {product.warranty} warranty
      </p>

      <div className="flex items-center justify-between pt-1">
        <span className="text-text font-bold">
          {formatCurrency(product.price)}
        </span>

        <button
          onClick={handleAddToCart}
          aria-label={`Add ${product.name} to cart`}
          className="p-2 bg-primary rounded-xl hover:brightness-110 transition-all active:scale-95 cursor-pointer"
        >
          <ShoppingCart className="text-white size-5" aria-hidden="true" />
        </button>
      </div>
    </Link>
  );
};

export default ProductCard;
