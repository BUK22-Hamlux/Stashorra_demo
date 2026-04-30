import { ShoppingCart, Trash2, Plus, Minus, CheckCircle } from "lucide-react";

const icons = {
  add: <ShoppingCart size={18} className="text-white shrink-0" />,
  remove: <Trash2 size={18} className="text-white shrink-0" />,
  increase: <Plus size={18} className="text-white shrink-0" />,
  decrease: <Minus size={18} className="text-white shrink-0" />,
  success: <CheckCircle size={18} className="text-white shrink-0" />,
};

const colors = {
  add: "bg-primary",
  remove: "bg-red-500",
  increase: "bg-primary",
  decrease: "bg-orange-400",
  success: "bg-green-500",
};

const CartToast = ({ t, type, message }) => {
  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg text-white text-sm font-medium max-w-xs w-full transition-all duration-300 ${
        colors[type] ?? "bg-gray-800"
      } ${t.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
    >
      {icons[type] ?? icons.success}
      <span className="leading-snug">{message}</span>
    </div>
  );
};

export default CartToast;
