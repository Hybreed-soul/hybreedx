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
    <div className="space-y-10">
      <header>
        <h1 className="text-5xl text-white">Payment</h1>
      </header>

      {state === "checking" && (
        <p className="text-lg text-slate-300">
          Confirming your payment, one moment...
        </p>
      )}

      {state === "missing" && (
        <div className="border-2 border-slate-700 bg-slate-800 p-8">
          <p className="text-lg text-slate-300">
            No payment reference found. If you just paid, check your email
            receipt from Paystack.
          </p>
        </div>
      )}

      {state === "success" && (
        <div className="space-y-6 border-2 border-teal-300 bg-slate-800 p-8">
          <h2 className="text-4xl text-teal-300">Payment confirmed</h2>
          <p className="max-w-xl text-lg text-slate-200">
            Thank you. Your pack is now in My packs. Keep this payment reference
            safe, because it lets you restore your pack on another device.
          </p>
          <p className="break-all border-2 border-dashed border-slate-600 p-4 font-mono text-amber-300">
            {reference}
          </p>
          <Link
            to="/my-packs"
            className="inline-block rounded-full bg-amber-300 px-8 py-3 font-semibold text-slate-900 hover:bg-amber-200"
          >
            Open my packs
          </Link>
        </div>
      )}

      {state === "failed" && (
        <div className="space-y-5 border-2 border-red-400 bg-slate-800 p-8">
          <h2 className="text-3xl text-red-400">{message}</h2>
          <p className="max-w-xl text-slate-300">
            If money left your account, keep your payment reference and get in
            touch through Book a Session.
          </p>
          <Link
            to="/cart"
            className="inline-block rounded-full border-2 border-slate-600 px-6 py-2 hover:border-slate-400"
          >
            Back to the cart
          </Link>
        </div>
      )}
    </div>
  );
}
