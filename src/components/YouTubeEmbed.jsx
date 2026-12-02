export default function YouTubeEmbed({ youtubeId, title }) {
  const missing = !youtubeId || youtubeId.startsWith("REPLACE");

  if (missing) {
    return (
      <div className="flex aspect-video items-center justify-center rounded-lg border border-dashed border-slate-600 bg-slate-950 p-4 text-center text-slate-400">
        Add your YouTube video ID in src/data/learn.js
      </div>
    );
  }

  return (
    <div className="aspect-video overflow-hidden rounded-lg">
      <iframe
        className="h-full w-full"
        src={`https://www.youtube.com/embed/${youtubeId}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
