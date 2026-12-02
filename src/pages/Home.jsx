import WeeklyCard from "../components/WeeklyCard";
import DailyQuote from "../components/DailyQuote";
import SocialEmbed from "../components/SocialEmbed";
import { weeklyVideo } from "../data/weeklyVideo";

export default function Home() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-bold text-amber-300">
          Welcome to my world
        </h1>
        <p className="mt-2 text-slate-300">
          Hybreed's Digital Product Identity
        </p>
      </header>

      <WeeklyCard />

      <section className="grid items-center gap-6 rounded-xl bg-slate-800 p-6 md:grid-cols-[minmax(0,420px)_1fr]">
        <SocialEmbed
          platform={weeklyVideo.platform}
          embedId={weeklyVideo.embedId}
          kind={weeklyVideo.kind}
          url={weeklyVideo.url}
          title={weeklyVideo.title}
        />
        <div>
          <p className="text-sm uppercase tracking-widest text-amber-300">
            {weeklyVideo.week}
          </p>
          <h2 className="mt-1 text-3xl font-bold">{weeklyVideo.title}</h2>
          <p className="mt-3 text-slate-300">{weeklyVideo.note}</p>
        </div>
      </section>

      <DailyQuote />
    </div>
  );
}
