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
    <div className="space-y-10">
      <header>
        <h1 className="text-5xl text-white">Shop</h1>
        <p className="mt-3 max-w-xl text-lg text-slate-300">
          Each pack is a track, a quote, a mindset, and a video.
        </p>
      </header>

      <div className="flex flex-wrap gap-3">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`rounded-full border-2 px-5 py-2 font-semibold ${
              active === f
                ? "border-amber-300 bg-amber-300 text-slate-900"
                : "border-slate-700 text-slate-300 hover:border-slate-500"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="text-slate-400">
          No packs here yet. They are on the way.
        </p>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
