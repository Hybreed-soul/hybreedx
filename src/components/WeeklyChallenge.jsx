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
  const complete = percent === 100;

  return (
    <section className="border-2 border-slate-700 bg-slate-800 p-6 md:p-8">
      <p className="text-amber-300">{challenge.week}</p>
      <h2 className="mt-1 text-4xl">{challenge.title}</h2>

      <div className="mt-6">
        <div className="h-4 overflow-hidden bg-slate-950">
          <div
            className={`h-full transition-all duration-500 ${
              complete ? "bg-teal-300" : "bg-amber-300"
            }`}
            style={{ width: `${percent}%` }}
          />
        </div>
        <p
          className={`mt-2 text-sm ${
            complete ? "font-semibold text-teal-300" : "text-slate-400"
          }`}
        >
          {complete
            ? "Week complete. Well played."
            : `${done.length} of ${total} done`}
        </p>
      </div>

      <ul className="mt-6 space-y-2">
        {challenge.items.map((item) => {
          const checked = done.includes(item.id);
          return (
            <li key={item.id}>
              <label
                className={`flex cursor-pointer items-center gap-4 border-2 bg-slate-900 p-4 hover:border-slate-500 ${
                  checked ? "border-slate-700" : "border-slate-700"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggle(item.id)}
                  className="h-5 w-5 shrink-0 accent-amber-300"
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
        className="mt-6 rounded-full border-2 border-slate-600 px-5 py-2 hover:border-slate-400"
      >
        Reset week
      </button>
    </section>
  );
}
