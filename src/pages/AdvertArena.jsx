import BusinessCard from "../components/BusinessCard";
import { businesses, featuredId } from "../data/businesses";

export default function AdvertArena() {
  const featured = businesses.find((b) => b.id === featuredId);
  const others = businesses.filter((b) => b.id !== featuredId);

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-bold text-amber-300">Advert Arena</h1>
        <p className="mt-2 text-slate-300">
          Business of the week, and more businesses worth knowing.
        </p>
      </header>

      {featured && (
        <section>
          <h2 className="mb-3 text-sm uppercase tracking-widest text-slate-400">
            Business of the week
          </h2>
          <BusinessCard business={featured} featured />
        </section>
      )}

      <section>
        <h2 className="mb-3 text-sm uppercase tracking-widest text-slate-400">
          Also in the arena
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {others.map((b) => (
            <BusinessCard key={b.id} business={b} />
          ))}
        </div>
      </section>
    </div>
  );
}
