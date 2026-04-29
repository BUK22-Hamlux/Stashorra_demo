import Button from "../ui/Button";
import { formatCurrency } from "../../util/formatCurrency";

const CartFooter = ({ totalPrice = 0, totalCartCount = 0, onClose }) => {
  return (
    <footer className="p-4 border border-text/10 rounded-2xl bg-section mt-6">
      <h2 className="text-text font-bold text-2xl mb-6">Order Summary</h2>

      <div className="text-text/70 space-y-3 mb-6">
        <div className="flex justify-between">
          <span>Total items</span>
          <span>{totalCartCount}</span>
        </div>

        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>{formatCurrency(totalPrice)}</span>
        </div>

        <div className="flex justify-between text-text font-bold text-xl pt-4 border-t border-text/10">
          <h2>Total</h2>
          <h2>{formatCurrency(totalPrice)}</h2>
        </div>

        <div className="flex flex-col gap-3 mt-6">
          (
          <>
            <Button
              text="Checkout"
              type="primary"
              optionalClassName="w-full"
              onClick={() => {
                onClose();
              }}
            />
            <Button
              text="Continue Shopping"
              optionalClassName="w-full bg-section hover:bg-background border border-text/10"
              onClick={() => {
                onClose();
              }}
            />
          </>
          ){" "}
        </div>
      </div>
    </footer>
  );
};

export default CartFooter;
