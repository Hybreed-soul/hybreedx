import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { products } from "../data/products";
import YouTubeEmbed from "../components/YouTubeEmbed";

export default function MyPacks() {
  const { library } = useCart();
  const owned = products.filter((p) => library.includes(p.id));

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-bold text-amber-300">My Packs</h1>
        <p className="mt-2 text-slate-300">
          Everything you have claimed, in one place.
        </p>
      </header>

      {owned.length === 0 ? (
        <div className="rounded-xl bg-slate-800 p-6">
          <p className="text-slate-300">You have not claimed any packs yet.</p>
          <Link
            to="/shop"
            className="mt-4 inline-block rounded bg-amber-300 px-4 py-2 font-semibold text-slate-900 hover:bg-amber-200"
          >
            Go to the Shop
          </Link>
        </div>
      ) : (
        <div className="space-y-8">
          {owned.map((p) => (
            <section
              key={p.id}
              className="space-y-5 rounded-xl bg-slate-800 p-6"
            >
              <div>
                <p className="text-sm uppercase tracking-widest text-amber-300">
                  {p.type}
                </p>
                <h2 className="mt-1 text-2xl font-bold">{p.name}</h2>
              </div>

              <div>
                <h3 className="mb-2 text-sm uppercase tracking-widest text-slate-400">
                  The track
                </h3>
                {p.track ? (
                  <audio controls preload="none" className="w-full">
                    <source src={p.track} />
                  </audio>
                ) : (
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
                <p className="text-slate-200">{p.posture}</p>
              </div>

              <div>
                <h3 className="mb-2 text-sm uppercase tracking-widest text-slate-400">
                  The video
                </h3>
                <YouTubeEmbed youtubeId={p.youtubeId} title={p.name} />
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
