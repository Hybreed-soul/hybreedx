import SocialEmbed from "./SocialEmbed";
import { booth } from "../data/booth";

export default function LearningBooth() {
  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-widest text-amber-300">
          Monthly Learning Booth · {booth.month}
        </p>
        <h2 className="mt-1 text-3xl font-bold">{booth.theme}</h2>
        <p className="mt-2 max-w-2xl text-slate-300">{booth.intro}</p>
      </div>

      <div className="grid items-start gap-6 md:grid-cols-2 xl:grid-cols-3">
        {booth.items.map((item) => (
          <article key={item.id} className="rounded-xl bg-slate-800 p-5">
            <h3 className="mb-3 text-xl font-bold">{item.title}</h3>
            <SocialEmbed
              platform={item.platform}
              embedId={item.embedId}
              kind={item.kind}
              url={item.url}
              title={item.title}
            />
            <p className="mt-4 text-slate-300">{item.note}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
