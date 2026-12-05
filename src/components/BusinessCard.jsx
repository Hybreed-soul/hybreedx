function Media({ business }) {
  if (business.image) {
    return (
      <img
        src={business.image}
        alt={business.name}
        className="h-full w-full object-cover"
      />
    );
  }
  return (
    <div className="flex h-full w-full items-center justify-center bg-slate-950 font-display text-9xl text-amber-300">
      {business.name.charAt(0)}
    </div>
  );
}

export default function BusinessCard({ business, featured = false }) {
  if (featured) {
    return (
      <article className="grid bg-amber-300 text-slate-900 md:grid-cols-2">
        <div className="relative aspect-[4/3] md:aspect-auto md:min-h-80">
          <div className="absolute inset-0">
            <Media business={business} />
          </div>
        </div>

        <div className="p-8 md:p-10">
          <span className="inline-block rounded-full bg-slate-900 px-4 py-1 text-sm font-semibold text-amber-300">
            Business of the week
          </span>
          <h3 className="mt-4 font-display text-5xl leading-none">
            {business.name}
          </h3>
          <p className="mt-2 font-semibold">{business.category}</p>
          <p className="mt-5 text-xl font-semibold">{business.tagline}</p>
          <p className="mt-3 max-w-prose text-slate-800">
            {business.description}
          </p>

          {business.contactLink && (
            <a
              href={business.contactLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-full bg-slate-900 px-6 py-3 font-semibold text-white hover:bg-slate-800"
            >
              Contact {business.name}
            </a>
          )}
        </div>
      </article>
    );
  }

  return (
    <article className="flex flex-col border-2 border-slate-700 bg-slate-800 transition-colors hover:border-amber-300">
      <div className="relative aspect-[4/3]">
        <div className="absolute inset-0">
          <Media business={business} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm text-slate-400">{business.category}</p>
        <h3 className="mt-1 font-display text-3xl leading-tight">
          {business.name}
        </h3>
        <p className="mt-3 font-semibold text-slate-200">{business.tagline}</p>
        <p className="mt-2 flex-1 text-slate-300">{business.description}</p>

        {business.contactLink && (
          <a
            href={business.contactLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block self-start rounded-full bg-amber-300 px-6 py-2 font-semibold text-slate-900 hover:bg-amber-200"
          >
            Contact {business.name}
          </a>
        )}
      </div>
    </article>
  );
}
