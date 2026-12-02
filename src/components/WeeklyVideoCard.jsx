import YouTubeEmbed from "./YouTubeEmbed";

export default function WeeklyVideoCard({ item }) {
  return (
    <section className="rounded-xl bg-slate-800 p-5">
      <p className="text-sm uppercase tracking-widest text-amber-300">
        {item.week}
      </p>
      <h2 className="mb-4 mt-1 text-2xl font-bold">{item.title}</h2>
      <YouTubeEmbed youtubeId={item.youtubeId} title={item.title} />
      <p className="mt-4 text-slate-300">{item.note}</p>
    </section>
  );
}
