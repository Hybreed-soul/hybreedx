import { Link } from "react-router-dom";
import { privacy, terms, site } from "../data/site";

export default function PolicyPage({ kind }) {
  const isTerms = kind === "terms";
  const title = isTerms ? "Terms and Refunds" : "Privacy";
  const sections = isTerms ? terms : privacy;

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-bold text-amber-300">{title}</h1>
        <p className="mt-2 text-sm text-slate-500">
          {site.brand} · Last updated: {site.lastUpdated}
        </p>
      </header>

      <div className="space-y-6">
        {sections.map((s) => (
          <section key={s.id} className="rounded-xl bg-slate-800 p-6">
            <h2 className="text-xl font-bold">{s.title}</h2>
            <div className="mt-3 space-y-3">
              {s.body.map((p) => (
                <p key={p} className="text-slate-300">
                  {p}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="rounded-xl border border-slate-700 p-6">
        <h2 className="text-lg font-bold">Contact</h2>
        {site.contactEmail ? (
          <p className="mt-2 text-slate-300">
            Email{" "}
            <a
              href={`mailto:${site.contactEmail}`}
              className="text-amber-300 hover:underline"
            >
              {site.contactEmail}
            </a>
          </p>
        ) : (
          <p className="mt-2 text-slate-300">
            Reach me through{" "}
            <Link to="/book" className="text-amber-300 hover:underline">
              Book a Session
            </Link>
            .
          </p>
        )}
      </section>
    </div>
  );
}
