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
    <div className="space-y-10">
      <header>
        <h1 className="text-5xl text-white">Your cart</h1>
      </header>

      {items.length === 0 ? (
        <div className="border-2 border-slate-700 bg-slate-800 p-8">
          <p className="text-lg text-slate-300">
            Your cart is empty. Pick a pack from the shop to get started.
          </p>
          <Link
            to="/shop"
            className="mt-5 inline-block rounded-full bg-amber-300 px-6 py-3 font-semibold text-slate-900 hover:bg-amber-200"
          >
            Browse the shop
          </Link>
        </div>
      ) : (
        <>
          <ul className="divide-y divide-slate-700 border-2 border-slate-700 bg-slate-800">
            {items.map((item) => (
              <li key={item.id} className="flex items-center gap-4 p-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center bg-slate-950 font-display text-3xl text-amber-300">
                  {item.name.charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-lg font-semibold">{item.name}</p>
                  <p className="text-sm text-slate-400">{item.type}</p>
                </div>
                <p
                  className={`text-lg font-bold ${
                    item.price === 0 ? "text-teal-300" : ""
                  }`}
                >
                  {money(item.price)}
                </p>
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-sm text-slate-400 underline hover:text-white"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center justify-between gap-4 border-2 border-slate-700 bg-slate-950 p-6">
            <p className="font-display text-3xl">Total: {money(total)}</p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={clearCart}
                className="rounded-full border-2 border-slate-600 px-5 py-2 hover:border-slate-400"
              >
                Clear cart
              </button>
              {freeCount > 0 && (
                <button
                  onClick={handleClaim}
                  className="rounded-full bg-amber-300 px-6 py-2 font-semibold text-slate-900 hover:bg-amber-200"
                >
                  Claim {freeCount} free pack{freeCount > 1 ? "s" : ""}
                </button>
              )}
            </div>
          </div>

          {paidItems.length > 0 && (
            <div className="space-y-4 border-2 border-amber-300 bg-slate-800 p-6">
              <h2 className="text-3xl">
                Pay for {paidItems.length} paid pack
                {paidItems.length > 1 ? "s" : ""}
              </h2>
              <p className="max-w-xl text-slate-300">
                Paystack handles the payment. You will be sent there to pay,
                then brought back here with your pack ready.
              </p>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full max-w-md border-2 border-slate-700 bg-slate-900 p-3 outline-none focus:border-amber-300"
              />
              {payError && <p className="text-red-400">{payError}</p>}
              <div>
                <button
                  onClick={handlePay}
                  disabled={paying}
                  className={`rounded-full px-8 py-3 font-semibold ${
                    paying
                      ? "cursor-not-allowed bg-slate-700 text-slate-400"
                      : "bg-amber-300 text-slate-900 hover:bg-amber-200"
                  }`}
                >
                  {paying ? "Starting payment..." : `Pay ${money(paidTotal)}`}
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
