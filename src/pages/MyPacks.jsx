import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { products } from "../data/products";
import YouTubeEmbed from "../components/YouTubeEmbed";

export default function MyPacks() {
  const { library, purchases, savePurchases } = useCart();
  const [reference, setReference] = useState("");
  const [restoreMessage, setRestoreMessage] = useState("");

  const owned = products.filter(
    (p) => library.includes(p.id) || p.id in purchases,
  );

  const handleRestore = async () => {
    const ref = reference.trim();
    if (!ref) {
      setRestoreMessage("Enter your payment reference.");
      return;
    }
    setRestoreMessage("Checking...");
    try {
      const res = await fetch(
        `/api/verify?reference=${encodeURIComponent(ref)}`,
      );
      const data = await res.json();
      if (res.ok && data.paid) {
        savePurchases(data.items, ref);
        setRestoreMessage("Purchase restored.");
        setReference("");
      } else {
        setRestoreMessage(
          data.error || "That reference could not be confirmed.",
        );
      }
    } catch {
      setRestoreMessage("Could not reach the server. Try again in a moment.");
    }
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-bold text-amber-300">My Packs</h1>
        <p className="mt-2 text-slate-300">
          Everything you have claimed or bought, in one place.
        </p>
      </header>

      {owned.length === 0 ? (
        <div className="rounded-xl bg-slate-800 p-6">
          <p className="text-slate-300">You have no packs yet.</p>
          <Link
            to="/shop"
            className="mt-4 inline-block rounded bg-amber-300 px-4 py-2 font-semibold text-slate-900 hover:bg-amber-200"
          >
            Go to the Shop
          </Link>
        </div>
      ) : (
        <div className="space-y-8">
          {owned.map((p) => {
            const bought = purchases[p.id];
            const track = bought ? bought.trackUrl : p.track;
            const download = bought ? bought.downloadUrl : "";
            const posture = bought ? bought.posture : p.posture;
            const youtubeId = bought ? bought.youtubeId : p.youtubeId;

            return (
              <section
                key={p.id}
                className="space-y-5 rounded-xl bg-slate-800 p-6"
              >
                <div>
                  <p className="text-sm uppercase tracking-widest text-amber-300">
                    {p.type}
                  </p>
                  <h2 className="mt-1 text-2xl font-bold">{p.name}</h2>
                  {bought && bought.reference && (
                    <p className="mt-1 break-all text-sm text-slate-500">
                      Payment reference: {bought.reference}
                    </p>
                  )}
                </div>

                <div>
                  <h3 className="mb-2 text-sm uppercase tracking-widest text-slate-400">
                    The track
                  </h3>
                  {track && (
                    <audio controls preload="none" className="w-full">
                      <source src={track} />
                    </audio>
                  )}
                  {download && (
                    <a
                      href={download}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-block rounded bg-amber-300 px-4 py-2 font-semibold text-slate-900 hover:bg-amber-200"
                    >
                      Download the track
                    </a>
                  )}
                  {!track && !download && (
                    <p className="text-slate-500">Track coming soon.</p>
                  )}
                </div>

                <div>
                  <h3 className="mb-2 text-sm uppercase tracking-widest text-slate-400">
                    The quote
                  </h3>
                  <p className="text-xl italic">"{p.quote}"</p>
                </div>

                <div>
                  <h3 className="mb-2 text-sm uppercase tracking-widest text-slate-400">
                    Mindset and Posture
                  </h3>
                  <p className="text-slate-200">{posture || "Coming soon."}</p>
                </div>

                {youtubeId && (
                  <div>
                    <h3 className="mb-2 text-sm uppercase tracking-widest text-slate-400">
                      The video
                    </h3>
                    <YouTubeEmbed youtubeId={youtubeId} title={p.name} />
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}

      <section className="rounded-xl border border-slate-700 p-5">
        <h2 className="text-lg font-bold">Restore a purchase</h2>
        <p className="mt-1 text-sm text-slate-400">
          Bought a pack on another device? Enter the payment reference from your
          checkout.
        </p>
        <div className="mt-3 flex flex-wrap gap-3">
          <input
            type="text"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder="Payment reference"
            className="min-w-0 flex-1 rounded border border-slate-700 bg-slate-900 p-3 outline-none focus:border-amber-300"
          />
          <button
            onClick={handleRestore}
            className="rounded bg-slate-700 px-4 py-2 hover:bg-slate-600"
          >
            Restore
          </button>
        </div>
        {restoreMessage && (
          <p className="mt-2 text-sm text-slate-300">{restoreMessage}</p>
        )}
      </section>
    </div>
  );
}
