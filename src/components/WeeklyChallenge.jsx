import { useEffect, useState } from "react";
import { challenge } from "../data/fitness";

const KEY = `hybreedx-challenge-${challenge.week}`;

function loadDone() {
  try {
    const saved = localStorage.getItem(KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export default function WeeklyChallenge() {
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

  const total = challenge.items.length;
  const percent = Math.round((done.length / total) * 100);

  return (
    <section className="rounded-xl bg-slate-800 p-6">
      <p className="text-sm uppercase tracking-widest text-amber-300">
        {challenge.week}
      </p>
      <h2 className="mt-1 text-2xl font-bold">{challenge.title}</h2>

      <div className="mt-4">
        <div className="h-3 overflow-hidden rounded-full bg-slate-950">
          <div
            className="h-full bg-amber-300 transition-all duration-500"
            style={{ width: `${percent}%` }}
          />
        </div>
        <p className="mt-2 text-sm text-slate-400">
          {done.length} of {total} done
        </p>
      </div>

      <ul className="mt-4 space-y-2">
        {challenge.items.map((item) => {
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
                <span className={checked ? "text-slate-500 line-through" : ""}>
                  {item.label}
                </span>
              </label>
            </li>
          );
        })}
      </ul>

      <button
        onClick={() => setDone([])}
        className="mt-4 rounded bg-slate-700 px-4 py-2 hover:bg-slate-600"
      >
        Reset week
      </button>
    </section>
  );
}
