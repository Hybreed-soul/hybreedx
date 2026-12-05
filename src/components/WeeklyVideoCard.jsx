import YouTubeEmbed from "./YouTubeEmbed";

export default function WeeklyVideoCard({ item }) {
  return (
    <section className="border-2 border-slate-700 bg-slate-800">
      <div className="p-6 pb-5">
        <p className="text-amber-300">{item.week}</p>
        <h2 className="mt-1 text-3xl">{item.title}</h2>
      </div>
      <div className="px-6">
        <YouTubeEmbed youtubeId={item.youtubeId} title={item.title} />
      </div>
      <p className="p-6 text-slate-300">{item.note}</p>
    </section>
  );
}
