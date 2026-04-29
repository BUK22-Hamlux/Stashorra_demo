import { ShoppingCart } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { formatCurrency } from "../../util/formatCurrency";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <button className="group block">
      <div className="bg-background space-y-2 p-4 rounded-lg shadow-md">
        <img
          src={product.image}
          alt={`${product.name} – ${product.category}`}
          loading="lazy"
          width={400}
          height={192}
          className="w-full h-48 object-cover rounded-md group-hover:scale-105 transition-transform duration-300"
        />
        <h3 className="text-text text-lg font-semibold truncate">
          {product.name}
        </h3>

        <div className="flex justify-between text-center">
          <h3 className="text-text font-bold">
            {formatCurrency(product.price)}
          </h3>
          <button
            onClick={handleAddToCart}
            aria-label={`Add ${product.name} to cart`}
            className="p-2 bg-blue-500 rounded-xl hover:bg-blue-600 cursor-pointer"
          >
            <ShoppingCart className="text-white size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </button>
  );
};

export default ProductCard;
