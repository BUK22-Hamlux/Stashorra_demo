import { useState } from "react";
import { CartContext } from "./CartContext";
import toast from "react-hot-toast";
import CartToast from "../components/ui/CartToast";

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

  const addToCart = (product, quantity = 1) => {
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
  };

  const removeFromCart = (id) => {
    const item = cartItems.find((i) => i.id === id);
    if (item) showToast("remove", `${item.name} removed from cart`);
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  };

  const increaseQuantity = (product) => {
    showToast("increase", `${product.name} quantity increased`);
    setCartItems((prev) =>
      prev.map((i) =>
        i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i,
      ),
    );
  };

  const decreaseQuantity = (product) => {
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
  };

  const clearCart = () => {
    showToast("remove", "Cart cleared");
    setCartItems([]);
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
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
