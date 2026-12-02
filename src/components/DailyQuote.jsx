import { quotes } from "../data/quotes";

function getTodaysQuote() {
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now - startOfYear) / 86400000);
  return quotes[dayOfYear % quotes.length];
}

export default function DailyQuote() {
  const quote = getTodaysQuote();
  return (
    <section className="rounded-xl border border-amber-300/30 bg-slate-950 p-6">
      <p className="text-sm uppercase tracking-widest text-amber-300">
        Quote of the day
      </p>
      <p className="mt-3 text-xl">"{quote.text}"</p>
      <p className="mt-2 text-slate-400">{quote.author}</p>
    </section>
  );
}
