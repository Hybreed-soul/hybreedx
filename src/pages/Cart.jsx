import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { currency } from "../data/products";

export default function Cart() {
  const { items, removeItem, clearCart, claimFree, total } = useCart();
  const navigate = useNavigate();

  const freeCount = items.filter((i) => i.price === 0).length;
  const paidCount = items.filter((i) => i.price > 0).length;

  const handleClaim = () => {
    claimFree();
    navigate("/my-packs");
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-bold text-amber-300">Your Cart</h1>
      </header>

      {items.length === 0 ? (
        <div className="rounded-xl bg-slate-800 p-6">
          <p className="text-slate-300">Your cart is empty.</p>
          <Link
            to="/shop"
            className="mt-4 inline-block rounded bg-amber-300 px-4 py-2 font-semibold text-slate-900 hover:bg-amber-200"
          >
            Go to the Shop
          </Link>
        </div>
      ) : (
        <>
          <ul className="space-y-3">
            {items.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between rounded-xl bg-slate-800 p-4"
              >
                <div>
                  <p className="text-sm uppercase tracking-widest text-amber-300">
                    {item.type}
                  </p>
                  <p className="text-lg font-semibold">{item.name}</p>
                </div>
                <div className="flex items-center gap-4">
                  <p className="text-lg font-bold">
                    {item.price === 0
                      ? "Free"
                      : `${currency}${item.price.toFixed(2)}`}
                  </p>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="rounded bg-slate-700 px-3 py-1 hover:bg-slate-600"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-slate-950 p-5">
            <p className="text-2xl font-bold">
              Total: {total === 0 ? "Free" : `${currency}${total.toFixed(2)}`}
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={clearCart}
                className="rounded bg-slate-700 px-4 py-2 hover:bg-slate-600"
              >
                Clear cart
              </button>
              {freeCount > 0 && (
                <button
                  onClick={handleClaim}
                  className="rounded bg-amber-300 px-4 py-2 font-semibold text-slate-900 hover:bg-amber-200"
                >
                  Claim {freeCount} free pack{freeCount > 1 ? "s" : ""}
                </button>
              )}
              {paidCount > 0 && (
                <button
                  disabled
                  className="cursor-not-allowed rounded bg-slate-700 px-4 py-2 font-semibold text-slate-400"
                >
                  Pay for {paidCount} paid pack{paidCount > 1 ? "s" : ""}{" "}
                  (coming)
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
