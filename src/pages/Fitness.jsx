import WeeklyVideoCard from "../components/WeeklyVideoCard";
import WeeklyChallenge from "../components/WeeklyChallenge";
import { workoutOfTheWeek, warmup } from "../data/fitness";

export default function Fitness() {
  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-5xl text-white">Fitness</h1>
        <p className="mt-3 max-w-xl text-lg text-slate-300">
          Stay strong, loose and ready to play.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-2">
        <WeeklyVideoCard item={workoutOfTheWeek} />

        <section className="border-2 border-slate-700 bg-slate-800 p-6 md:p-8">
          <h2 className="text-3xl">Drummer’s warm-up</h2>
          <ol className="mt-6 space-y-5">
            {warmup.map((step, index) => (
              <li key={step.id} className="flex items-baseline gap-5">
                <span className="w-8 shrink-0 font-display text-4xl text-amber-300">
                  {index + 1}
                </span>
                <div>
                  <p className="text-lg font-semibold">{step.name}</p>
                  <p className="text-slate-400">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <WeeklyChallenge />

      <p className="border-l-4 border-slate-600 pl-4 text-sm text-slate-400">
        This is general guidance, not medical advice. Stop if anything hurts,
        and talk to a doctor or physiotherapist about pain or injury.
      </p>
    </div>
  );
}
