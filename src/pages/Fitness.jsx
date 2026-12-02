import WeeklyVideoCard from "../components/WeeklyVideoCard";
import WeeklyChallenge from "../components/WeeklyChallenge";
import { workoutOfTheWeek, warmup } from "../data/fitness";

export default function Fitness() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-bold text-amber-300">Fitness</h1>
        <p className="mt-2 text-slate-300">
          Stay strong, loose and ready to play.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <WeeklyVideoCard item={workoutOfTheWeek} />

        <section className="rounded-xl bg-slate-800 p-6">
          <h2 className="text-2xl font-bold">Drummer's Warm-Up</h2>
          <ol className="mt-4 space-y-3">
            {warmup.map((step, index) => (
              <li key={step.id} className="flex gap-4 rounded bg-slate-900 p-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-300 font-bold text-slate-900">
                  {index + 1}
                </span>
                <div>
                  <p className="font-semibold">{step.name}</p>
                  <p className="text-sm text-slate-400">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <WeeklyChallenge />

      <p className="rounded-xl border border-slate-700 p-4 text-sm text-slate-400">
        This is general guidance, not medical advice. Stop if anything hurts,
        and talk to a doctor or physiotherapist about pain or injury.
      </p>
    </div>
  );
}
