import { weekly } from "../data/weekly";

export default function WeeklyCard() {
  return (
    <section className="overflow-hidden rounded-xl bg-slate-800 md:flex">
      <div className="overflow-hidden md:w-1/2">
        <img
          src={weekly.photo}
          alt="Hybreed of the week"
          className="slide-from-top h-64 w-full object-cover md:h-full"
        />
      </div>
      <div className="slide-from-bottom flex flex-col justify-center p-8 md:w-1/2">
        <p className="text-sm uppercase tracking-widest text-amber-300">
          Mantra of the week · {weekly.week}
        </p>
        <blockquote className="mt-4 text-3xl font-semibold leading-snug">
          "{weekly.mantra}"
        </blockquote>
        <p className="mt-5 text-slate-400">{weekly.author}</p>
      </div>
    </section>
  );
}
