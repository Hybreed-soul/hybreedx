import WeeklyVideoCard from "../components/WeeklyVideoCard";
import LearningBooth from "../components/LearningBooth";
import { videoOfTheWeek, lessonOfTheWeek } from "../data/learn";

export default function Learn() {
  return (
    <div className="space-y-12">
      <div className="space-y-8">
        <header>
          <h1 className="text-4xl font-bold text-amber-300">Learn</h1>
          <p className="mt-2 text-slate-300">
            This week's video and lesson, picked for musicians.
          </p>
        </header>
        <div className="grid gap-6 lg:grid-cols-2">
          <WeeklyVideoCard item={videoOfTheWeek} />
          <WeeklyVideoCard item={lessonOfTheWeek} />
        </div>
      </div>

      <LearningBooth />
    </div>
  );
}
