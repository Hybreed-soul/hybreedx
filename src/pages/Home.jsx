import WeeklyCard from "../components/WeeklyCard";
import DailyQuote from "../components/DailyQuote";
import SocialEmbed from "../components/SocialEmbed";
import { weeklyVideo } from "../data/weeklyVideo";

export default function Home() {
  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-5xl text-white md:text-6xl">Welcome to my world</h1>
        <p className="mt-3 max-w-xl text-lg text-slate-300">
          Hybreed’s Digital Product Identity
        </p>
      </header>

      <WeeklyCard />

      <section className="grid items-center gap-8 rounded-xl bg-slate-800 p-6 md:grid-cols-[minmax(0,420px)_1fr] md:p-8">
        <SocialEmbed
          platform={weeklyVideo.platform}
          embedId={weeklyVideo.embedId}
          kind={weeklyVideo.kind}
          url={weeklyVideo.url}
          title={weeklyVideo.title}
        />
        <div>
          <p className="text-amber-300">{weeklyVideo.week}</p>
          <h2 className="mt-1 text-3xl">{weeklyVideo.title}</h2>
          <p className="mt-3 max-w-prose text-slate-300">{weeklyVideo.note}</p>
        </div>
      </section>

      <DailyQuote />
    </div>
  );
}
