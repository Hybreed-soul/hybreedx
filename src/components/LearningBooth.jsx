import SocialEmbed from "./SocialEmbed";
import { booth } from "../data/booth";

const platformNames = {
  youtube: "On YouTube",
  instagram: "On Instagram",
  tiktok: "On TikTok",
};

export default function LearningBooth() {
  return (
    <section className="space-y-8">
      <div>
        <h2 className="text-4xl">Monthly learning booth</h2>
        <p className="mt-2 text-xl text-amber-300">{booth.month}</p>
        <p className="mt-5 font-display text-3xl leading-tight">
          {booth.theme}
        </p>
        <p className="mt-3 max-w-2xl text-slate-300">{booth.intro}</p>
      </div>

      <div className="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        {booth.items.map((item) => (
          <article
            key={item.id}
            className="border-2 border-slate-700 bg-slate-800 p-5"
          >
            <p className="text-sm text-slate-400">
              {platformNames[item.platform] || "Online"}
            </p>
            <h3 className="mb-4 mt-1 font-display text-2xl leading-tight">
              {item.title}
            </h3>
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
