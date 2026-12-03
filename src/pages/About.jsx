import { Link } from "react-router-dom";
import { about, site } from "../data/site";

export default function About() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-bold text-amber-300">About</h1>
        <p className="mt-2 text-slate-300">{about.headline}</p>
      </header>

      <section className="space-y-4 rounded-xl bg-slate-800 p-6">
        {about.paragraphs.map((p) => (
          <p key={p} className="text-slate-200">
            {p}
          </p>
        ))}
      </section>

      <section className="rounded-xl bg-slate-800 p-6">
        <h2 className="text-2xl font-bold">What you will find here</h2>
        <ul className="mt-4 space-y-2">
          {about.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-slate-300">
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-amber-300" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-xl border border-slate-700 p-6">
        <h2 className="text-xl font-bold">Contact</h2>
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
