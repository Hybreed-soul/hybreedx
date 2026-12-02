import { useState } from "react";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

const filters = ["All", "Free", "Paid"];

export default function Shop() {
  const [active, setActive] = useState("All");

  const visible = products.filter((p) => {
    if (active === "Free") return p.price === 0;
    if (active === "Paid") return p.price > 0;
    return true;
  });

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-bold text-amber-300">Shop</h1>
        <p className="mt-2 text-slate-300">
          Packs from Hybreed-soul: a track, a quote, a mindset, and a video.
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`rounded px-4 py-2 font-semibold ${
              active === f
                ? "bg-amber-300 text-slate-900"
                : "bg-slate-800 hover:bg-slate-700"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="text-slate-400">
          Nothing here yet. Paid packs are coming.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
