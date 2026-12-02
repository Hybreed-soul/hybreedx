import { techProducts } from "../data/techArena";

export default function TechArena() {
  return (
    <section className="mt-16 border-t border-slate-800 pt-8">
      <p className="text-sm uppercase tracking-widest text-amber-300">
        Tech Arena
      </p>
      <h2 className="mt-1 text-2xl font-bold">Also made by HybreedX</h2>

      <div className="mt-5 grid gap-6 md:grid-cols-2">
        {techProducts.map((t) => (
          <article key={t.id} className="rounded-xl bg-slate-800 p-5">
            <p className="text-sm uppercase tracking-widest text-slate-400">
              {t.tag}
            </p>
            <h3 className="mt-1 text-xl font-bold">{t.name}</h3>
            <p className="mt-2 text-slate-400">{t.description}</p>

            {t.url ? (
              <a
                href={t.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block rounded bg-amber-300 px-4 py-2 font-semibold text-slate-900 hover:bg-amber-200"
              >
                Visit {t.name}
              </a>
            ) : (
              <p className="mt-4 text-sm text-slate-500">{t.status}</p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
