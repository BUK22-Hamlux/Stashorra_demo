import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import CartDrawer from "../Cart/CartDrawer";
import { useCart } from "../../context/CartContext";

function Navbar() {
  const { totalCartCount } = useCart();

  const [openCartModal, setOpenCartModal] = useState(false);

  return (
    <nav className="sticky top-0 w-full z-50 bg-background border-b border-border-main flex items-center justify-between p-3 md:px-8 text-text">
      <div className="flex items-center gap-8">
        <p className="w-20 h-fit font-bold text-2xl">Stashorra</p>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <button
          onClick={() => setOpenCartModal(true)}
          className="relative p-2 hover:bg-section rounded-full transition-colors cursor-pointer"
          aria-label={`Open shopping cart${totalCartCount > 0 ? `, ${totalCartCount} item${totalCartCount > 1 ? "s" : ""}` : ""}`}
        >
          <ShoppingCart size={20} aria-hidden="true" />
          <span
            aria-hidden="true"
            className={`absolute ${totalCartCount <= 0 ? "hidden" : "flex"} top-0 right-0 bg-primary text-white text-[10px] font-bold px-1.5 rounded-full border-2 border-background`}
          >
            {totalCartCount}
          </span>
        </button>

        {openCartModal && (
          <CartDrawer onClose={() => setOpenCartModal(false)} />
        )}
      </div>
    </nav>
  );
}

export default Navbar;
