import Overlay from "../ui/Overlay";
import { X } from "lucide-react";
import ListItemsInCart from "./CartItems";
import EmptyCart from "./EmptyCart";
import { useCart } from "../../context/CartContext";
import { useEffect, useRef } from "react";

function CartView({ onClose }) {
  const { totalCartCount } = useCart();
  const closeButtonRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  // move focus to the close button when the drawer has open.
  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  return (
    <div className="fixed inset-0 h-screen z-51 flex justify-end">
      <Overlay onClose={onClose} aria-hidden="true" />

      <div className="w-full sm:w-1/2 md:1/3 h-screen bg-background flex flex-col z-51 shadow-lg">
        <div className="flex justify-between items-center px-4 py-4 text-text/70 border-b border-text/50">
          <h2 className="font-semibold text-lg">Your Cart</h2>

          <button
            ref={closeButtonRef}
            onClick={onClose}
            aria-label="Close shopping cart"
            className="p-1 rounded hover:bg-section transition-colors"
          >
            <X aria-hidden="true" />
          </button>
        </div>

        <div className="h-full flex flex-col overflow-hidden">
          {totalCartCount === 0 ? (
            <EmptyCart onClose={onClose} />
          ) : (
            <ListItemsInCart onClose={onClose} />
          )}
        </div>
      </div>
    </div>
  );
}

export default CartView;
