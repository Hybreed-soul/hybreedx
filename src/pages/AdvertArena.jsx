import { Link } from "react-router-dom";
import BusinessCard from "../components/BusinessCard";
import { businesses, featuredId } from "../data/businesses";

export default function AdvertArena() {
  const featured = businesses.find((b) => b.id === featuredId);
  const others = businesses.filter((b) => b.id !== featuredId);

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-5xl text-white">Advert Arena</h1>
        <p className="mt-3 max-w-xl text-lg text-slate-300">
          Businesses I back, one in the spotlight each week.
        </p>
      </header>

      {featured && <BusinessCard business={featured} featured />}

      <section className="space-y-6">
        <h2 className="text-3xl">Also in the arena</h2>
        <div className="grid gap-8 md:grid-cols-2">
          {others.map((b) => (
            <BusinessCard key={b.id} business={b} />
          ))}
        </div>
      </section>

      <section className="border-2 border-dashed border-slate-600 p-6">
        <h2 className="text-2xl">Want your business here?</h2>
        <p className="mt-2 max-w-xl text-slate-300">
          Tell me about your product and we will plan a spot in the arena.
        </p>
        <Link
          to="/book"
          className="mt-4 inline-block rounded-full bg-amber-300 px-6 py-3 font-semibold text-slate-900 hover:bg-amber-200"
        >
          Book a Session
        </Link>
      </section>
    </div>
  );
}
