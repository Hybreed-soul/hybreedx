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
    <div className="space-y-10">
      <header>
        <h1 className="text-5xl text-white">My packs</h1>
        <p className="mt-3 max-w-xl text-lg text-slate-300">
          Everything you have claimed or bought, ready to play.
        </p>
      </header>

      {owned.length === 0 ? (
        <div className="border-2 border-slate-700 bg-slate-800 p-8">
          <p className="text-lg text-slate-300">
            You have no packs yet. Claim a free one to start your collection.
          </p>
          <Link
            to="/shop"
            className="mt-5 inline-block rounded-full bg-amber-300 px-6 py-3 font-semibold text-slate-900 hover:bg-amber-200"
          >
            Browse the shop
          </Link>
        </div>
      ) : (
        <div className="space-y-10">
          {owned.map((p) => {
            const bought = purchases[p.id];
            const track = bought ? bought.trackUrl : p.track;
            const download = bought ? bought.downloadUrl : "";
            const posture = bought ? bought.posture : p.posture;
            const youtubeId = bought ? bought.youtubeId : p.youtubeId;

            return (
              <article
                key={p.id}
                className="border-2 border-slate-700 bg-slate-800 md:flex"
              >
                <div className="md:w-64 md:shrink-0">
                  <div className="aspect-square bg-slate-950">
                    {p.cover ? (
                      <img
                        src={p.cover}
                        alt={p.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center font-display text-9xl text-amber-300">
                        {p.name.charAt(0)}
                      </div>
                    )}
                  </div>
                </div>

                <div className="min-w-0 flex-1 space-y-6 p-6 md:p-8">
                  <div>
                    <p className="text-sm text-slate-400">{p.type}</p>
                    <h2 className="mt-1 text-3xl leading-tight">{p.name}</h2>
                    {bought && bought.reference && (
                      <p className="mt-2 break-all text-sm text-slate-500">
                        Payment reference: {bought.reference}
                      </p>
                    )}
                  </div>

                  <blockquote className="border-l-4 border-amber-300 pl-4 text-2xl italic leading-snug">
                    “{p.quote}”
                  </blockquote>

                  <div>
                    <h3 className="mb-2 font-semibold text-slate-400">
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
                        className="mt-3 inline-block rounded-full bg-amber-300 px-6 py-2 font-semibold text-slate-900 hover:bg-amber-200"
                      >
                        Download the track
                      </a>
                    )}
                    {!track && !download && (
                      <p className="text-slate-500">Track coming soon.</p>
                    )}
                  </div>

                  <div>
                    <h3 className="mb-2 font-semibold text-slate-400">
                      Mindset and posture
                    </h3>
                    <p className="max-w-prose text-slate-200">
                      {posture || "Coming soon."}
                    </p>
                  </div>

                  {youtubeId && (
                    <div>
                      <h3 className="mb-2 font-semibold text-slate-400">
                        The video
                      </h3>
                      <YouTubeEmbed youtubeId={youtubeId} title={p.name} />
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      <section className="border-2 border-dashed border-slate-600 p-6">
        <h2 className="text-2xl">Restore a purchase</h2>
        <p className="mt-2 max-w-xl text-slate-400">
          Bought a pack on another device? Enter the payment reference from your
          checkout.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <input
            type="text"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder="Payment reference"
            className="min-w-0 flex-1 border-2 border-slate-700 bg-slate-900 p-3 outline-none focus:border-amber-300"
          />
          <button
            onClick={handleRestore}
            className="rounded-full border-2 border-slate-600 px-6 py-2 hover:border-slate-400"
          >
            Restore
          </button>
        </div>
        {restoreMessage && (
          <p className="mt-3 text-sm text-slate-300">{restoreMessage}</p>
        )}
      </section>
    </div>
  );
}
