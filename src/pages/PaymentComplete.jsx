import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function PaymentComplete() {
  const [params] = useSearchParams();
  const reference = params.get("reference") || params.get("trxref");
  const { savePurchases } = useCart();
  const [state, setState] = useState(reference ? "checking" : "missing");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!reference) return;
    let cancelled = false;

    async function check() {
      try {
        const res = await fetch(
          `/api/verify?reference=${encodeURIComponent(reference)}`,
        );
        const data = await res.json();
        if (cancelled) return;
        if (res.ok && data.paid) {
          savePurchases(data.items, reference);
          setState("success");
        } else {
          setMessage(data.error || "We could not confirm this payment.");
          setState("failed");
        }
      } catch {
        if (!cancelled) {
          setMessage("Could not reach the server. Try again in a moment.");
          setState("failed");
        }
      }
    }

    check();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reference]);

  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold text-amber-300">Payment</h1>

      {state === "checking" && (
        <p className="text-slate-300">Confirming your payment, one moment...</p>
      )}

      {state === "missing" && (
        <p className="text-slate-300">
          No payment reference found. If you just paid, check your email receipt
          from Paystack.
        </p>
      )}

      {state === "success" && (
        <div className="space-y-4 rounded-xl bg-slate-800 p-6">
          <p className="text-2xl font-bold">Payment confirmed. Thank you!</p>
          <p className="text-slate-300">
            Your pack is now in My Packs. Keep this payment reference safe, it
            lets you restore your pack on another device:
          </p>
          <p className="break-all rounded bg-slate-950 p-3 font-mono text-amber-300">
            {reference}
          </p>
          <Link
            to="/my-packs"
            className="inline-block rounded bg-amber-300 px-4 py-2 font-semibold text-slate-900 hover:bg-amber-200"
          >
            Go to My Packs
          </Link>
        </div>
      )}

      {state === "failed" && (
        <div className="space-y-4 rounded-xl bg-slate-800 p-6">
          <p className="text-xl font-bold text-red-400">{message}</p>
          <p className="text-slate-300">
            If money left your account, keep your payment reference and contact
            us through Book a Session.
          </p>
          <Link
            to="/cart"
            className="inline-block rounded bg-slate-700 px-4 py-2 hover:bg-slate-600"
          >
            Back to the cart
          </Link>
        </div>
      )}
    </div>
  );
}
