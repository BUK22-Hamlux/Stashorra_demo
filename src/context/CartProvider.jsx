import { useState } from "react";
import { CartContext } from "./CartContext";
import toast from "react-hot-toast";
import CartToast from "../components/ui/CartToast";
import {
  addToCartService,
  removeFromCartService,
  increaseQuantityService,
  decreaseQuantityService,
} from "../services/cartService";

const showToast = (type, message) => {
  toast.custom((t) => <CartToast t={t} type={type} message={message} />, {
    duration: 2000,
    position: "top-right",
  });
};

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const totalCartCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0,
  );
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const addToCart = async (product, quantity = 1) => {
    try {
      await addToCartService();

      const exists = cartItems.find((i) => String(i.id) === String(product.id));

      if (exists) {
        showToast(
          "increase",
          `${exists.quantity + quantity} ${product.name} now in cart`,
        );
      } else {
        showToast("add", `${product.name} added to cart`);
      }

      setCartItems((prev) => {
        if (exists) {
          return prev.map((i) =>
            String(i.id) === String(product.id)
              ? { ...i, quantity: i.quantity + quantity }
              : i,
          );
        }
        return [...prev, { ...product, quantity }];
      });
    } catch (err) {
      showToast("error", err);
    }
  };

  const removeFromCart = async (id) => {
    try {
      await removeFromCartService();
      const item = cartItems.find((i) => i.id === id);

      if (item) {
        showToast("remove", `${item.name} removed from cart`);
        setCartItems((prev) => prev.filter((i) => i.id !== id));
      } else throw new Error("Item not found in cart");
    } catch (err) {
      showToast("error", err);
    }
  };

  const increaseQuantity = async (product) => {
    try {
      await increaseQuantityService();
      showToast("increase", `${product.name} quantity increased`);
      setCartItems((prev) =>
        prev.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i,
        ),
      );
    } catch (err) {
      showToast("error", err);
    }
  };

  const decreaseQuantity = async (product) => {
    try {
      await decreaseQuantityService();
      const item = cartItems.find((i) => i.id === product.id);

      if (item?.quantity === 1) {
        showToast("remove", `${product.name} removed from cart`);
      } else {
        showToast("decrease", `${product.name} quantity decreased`);
      }

      setCartItems((prev) =>
        prev
          .map((i) =>
            i.id === product.id ? { ...i, quantity: i.quantity - 1 } : i,
          )
          .filter((i) => i.quantity > 0),
      );
    } catch (err) {
      showToast("error", err);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        totalCartCount,
        totalPrice,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
