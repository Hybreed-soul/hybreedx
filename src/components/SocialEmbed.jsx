const labels = {
  youtube: "YouTube",
  tiktok: "TikTok",
  instagram: "Instagram",
};

export default function SocialEmbed({
  platform,
  embedId,
  kind = "reel",
  url,
  title,
}) {
  const missing = !embedId || embedId.startsWith("REPLACE");
  const label = labels[platform] || "the original";

  let frame = null;

  if (missing) {
    frame = (
      <div className="flex min-h-48 items-center justify-center rounded-lg border border-dashed border-slate-600 bg-slate-950 p-4 text-center text-slate-400">
        Add your {label} ID in src/data/booth.js
      </div>
    );
  } else if (platform === "youtube") {
    frame = (
      <div className="aspect-video overflow-hidden rounded-lg">
        <iframe
          className="h-full w-full"
          src={`https://www.youtube.com/embed/${embedId}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  } else if (platform === "tiktok") {
    frame = (
      <iframe
        className="mx-auto h-[740px] w-full max-w-[325px] rounded-lg"
        src={`https://www.tiktok.com/embed/v2/${embedId}`}
        title={title}
        loading="lazy"
        allow="encrypted-media; fullscreen"
        allowFullScreen
      />
    );
  } else if (platform === "instagram") {
    frame = (
      <iframe
        className="mx-auto h-[620px] w-full max-w-[400px] rounded-lg bg-white"
        src={`https://www.instagram.com/${kind}/${embedId}/embed`}
        title={title}
        loading="lazy"
        scrolling="no"
        allowFullScreen
      />
    );
  }

  return (
    <div>
      {frame}
      {url && (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block text-sm text-amber-300 hover:underline"
        >
          Open on {label}
        </a>
      )}
    </div>
  );
}
