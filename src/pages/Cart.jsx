import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { currency } from "../data/products";

const money = (n) =>
  n === 0 ? "Free" : `${currency}${n.toLocaleString("en-NG")}`;

export default function Cart() {
  const { items, removeItem, clearCart, claimFree, total } = useCart();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState("");

  const freeCount = items.filter((i) => i.price === 0).length;
  const paidItems = items.filter((i) => i.price > 0);
  const paidTotal = paidItems.reduce((sum, i) => sum + i.price, 0);

  const handleClaim = () => {
    claimFree();
    navigate("/my-packs");
  };

  const handlePay = async () => {
    setPayError("");
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setPayError("Enter a valid email address to pay.");
      return;
    }
    setPaying(true);
    try {
      const res = await fetch("/api/initialize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          ids: paidItems.map((i) => i.id),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        setPayError(data.error || "Could not start the payment.");
        setPaying(false);
        return;
      }
      window.location.href = data.url;
    } catch {
      setPayError(
        "Payment only works on the live site, with an internet connection.",
      );
      setPaying(false);
    }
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
                  <p className="text-lg font-bold">{money(item.price)}</p>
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
            <p className="text-2xl font-bold">Total: {money(total)}</p>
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
            </div>
          </div>

          {paidItems.length > 0 && (
            <div className="space-y-3 rounded-xl bg-slate-800 p-5">
              <h2 className="text-xl font-bold">
                Pay for {paidItems.length} paid pack
                {paidItems.length > 1 ? "s" : ""}
              </h2>
              <p className="text-slate-400">
                Payment is handled by Paystack. You will be sent there to pay,
                then brought back here.
              </p>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full rounded border border-slate-700 bg-slate-900 p-3 outline-none focus:border-amber-300"
              />
              {payError && <p className="text-red-400">{payError}</p>}
              <button
                onClick={handlePay}
                disabled={paying}
                className={`rounded px-6 py-3 font-semibold ${
                  paying
                    ? "cursor-not-allowed bg-slate-700 text-slate-400"
                    : "bg-amber-300 text-slate-900 hover:bg-amber-200"
                }`}
              >
                {paying ? "Starting payment..." : `Pay ${money(paidTotal)}`}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
