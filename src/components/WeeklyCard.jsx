import { weekly } from "../data/weekly";

export default function WeeklyCard() {
  return (
    <section className="relative overflow-hidden rounded-xl bg-slate-800 px-6 py-10 md:px-12 md:py-14">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div className="slide-from-top relative mx-auto w-full max-w-sm md:mx-0">
          <div
            className="vinyl absolute -right-10 top-1/2 aspect-square h-[90%] -translate-y-1/2 rounded-full"
            aria-hidden="true"
          />
          <img
            src={weekly.photo}
            alt="Hybreed, photo of the week"
            className="relative aspect-square w-full object-cover shadow-[10px_10px_0_0_var(--color-amber-300)]"
          />
        </div>

        <div className="slide-from-bottom">
          <p className="text-amber-300">Mantra of the week</p>
          <blockquote className="mt-3 font-display text-4xl leading-tight md:text-5xl">
            “{weekly.mantra}”
          </blockquote>
          <p className="mt-6 text-slate-300">
            {weekly.author}, {weekly.week}
          </p>
        </div>
      </div>
    </section>
  );
}
