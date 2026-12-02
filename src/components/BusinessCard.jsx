export default function BusinessCard({ business, featured = false }) {
  return (
    <article
      className={`overflow-hidden rounded-xl bg-slate-800 ${
        featured ? "md:flex" : ""
      }`}
    >
      {business.image ? (
        <img
          src={business.image}
          alt={business.name}
          className={`w-full object-cover ${
            featured ? "h-64 md:h-auto md:w-1/2" : "h-48"
          }`}
        />
      ) : (
        <div
          className={`flex w-full items-center justify-center bg-slate-950 text-6xl font-bold text-amber-300 ${
            featured ? "h-64 md:h-auto md:w-1/2" : "h-48"
          }`}
        >
          {business.name.charAt(0)}
        </div>
      )}

      <div className={`p-6 ${featured ? "md:w-1/2" : ""}`}>
        <p className="text-sm uppercase tracking-widest text-amber-300">
          {business.category}
        </p>
        <h3 className={`mt-1 font-bold ${featured ? "text-3xl" : "text-xl"}`}>
          {business.name}
        </h3>
        <p className="mt-2 font-semibold text-slate-200">{business.tagline}</p>
        <p className="mt-3 text-slate-400">{business.description}</p>

        {business.contactLink && (
          <a
            href={business.contactLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block rounded bg-amber-300 px-4 py-2 font-semibold text-slate-900 hover:bg-amber-200"
          >
            Contact
          </a>
        )}
      </div>
    </article>
  );
}
