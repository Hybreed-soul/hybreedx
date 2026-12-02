import { useEffect, useState } from "react";
import {
  sections,
  checklist,
  officialLinks,
  lastChecked,
} from "../data/adsMoney";

const KEY = "hybreedx-ads-checklist";

function loadDone() {
  try {
    const saved = localStorage.getItem(KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export default function AdsMoney() {
  const [done, setDone] = useState(loadDone);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(done));
    } catch {
      // storage unavailable, the checklist still works for this visit
    }
  }, [done]);

  const toggle = (id) => {
    setDone((current) =>
      current.includes(id) ? current.filter((x) => x !== id) : [...current, id],
    );
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-bold text-amber-300">Ads and Money</h1>
        <p className="mt-2 text-slate-300">
          Can you make money from ads on your own site? Here is the plain
          version.
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Last checked: {lastChecked}. Rules change, so always confirm with the
          official pages below.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        {sections.map((s) => (
          <section key={s.id} className="rounded-xl bg-slate-800 p-6">
            <h2 className="text-2xl font-bold">{s.title}</h2>
            <p className="mt-2 text-slate-300">{s.intro}</p>
            <ul className="mt-4 space-y-2">
              {s.points.map((p) => (
                <li key={p} className="flex gap-3 text-slate-300">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-amber-300" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="rounded-xl bg-slate-800 p-6">
        <h2 className="text-2xl font-bold">Before you apply</h2>
        <p className="mt-1 text-sm text-slate-400">
          {done.length} of {checklist.length} ready
        </p>
        <ul className="mt-4 space-y-2">
          {checklist.map((item) => {
            const checked = done.includes(item.id);
            return (
              <li key={item.id}>
                <label className="flex cursor-pointer items-center gap-3 rounded bg-slate-900 p-3 hover:bg-slate-950">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggle(item.id)}
                    className="h-5 w-5 accent-amber-300"
                  />
                  <span
                    className={checked ? "text-slate-500 line-through" : ""}
                  >
                    {item.label}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="rounded-xl border border-slate-700 p-6">
        <h2 className="text-xl font-bold">Official pages</h2>
        <ul className="mt-3 space-y-2">
          {officialLinks.map((l) => (
            <li key={l.url}>
              <a
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-300 hover:underline"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-slate-400">
          General information, not financial or tax advice.
        </p>
      </section>
    </div>
  );
}
