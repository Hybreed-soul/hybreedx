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

  const ready = done.length === checklist.length;

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-5xl text-white">Ads and money</h1>
        <p className="mt-3 max-w-xl text-lg text-slate-300">
          Can you make money from ads on your own site? Here is the plain
          version.
        </p>
        <p className="mt-2 text-sm text-slate-500">
          Last checked: {lastChecked}. Rules change, so confirm with the
          official pages below.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-2">
        {sections.map((s) => (
          <section
            key={s.id}
            className={`border-2 bg-slate-800 p-6 md:p-8 ${
              s.id === "where-money-comes-from"
                ? "border-amber-300"
                : "border-slate-700"
            }`}
          >
            <h2 className="text-3xl">{s.title}</h2>
            <p className="mt-3 text-slate-300">{s.intro}</p>
            <ul className="mt-5 space-y-3">
              {s.points.map((p) => (
                <li key={p} className="flex gap-3 text-slate-300">
                  <span className="mt-2 h-2 w-2 shrink-0 bg-amber-300" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="border-2 border-slate-700 bg-slate-800 p-6 md:p-8">
        <h2 className="text-3xl">Before you apply</h2>
        <p
          className={`mt-2 text-sm ${
            ready ? "font-semibold text-teal-300" : "text-slate-400"
          }`}
        >
          {ready
            ? "Everything is ready. Time to apply."
            : `${done.length} of ${checklist.length} ready`}
        </p>
        <ul className="mt-5 space-y-2">
          {checklist.map((item) => {
            const checked = done.includes(item.id);
            return (
              <li key={item.id}>
                <label className="flex cursor-pointer items-center gap-4 border-2 border-slate-700 bg-slate-900 p-4 hover:border-slate-500">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggle(item.id)}
                    className="h-5 w-5 shrink-0 accent-amber-300"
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

      <section className="border-2 border-dashed border-slate-600 p-6">
        <h2 className="text-2xl">Official pages</h2>
        <ul className="mt-4 space-y-2">
          {officialLinks.map((l) => (
            <li key={l.url}>
              <a
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-300 underline hover:text-amber-200"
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
