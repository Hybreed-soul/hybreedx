import WeeklyVideoCard from "../components/WeeklyVideoCard";
import LearningBooth from "../components/LearningBooth";
import { videoOfTheWeek, lessonOfTheWeek } from "../data/learn";

export default function Learn() {
  return (
    <div className="space-y-14">
      <div className="space-y-10">
        <header>
          <h1 className="text-5xl text-white">Learn</h1>
          <p className="mt-3 max-w-xl text-lg text-slate-300">
            This week’s video and lesson, picked for musicians.
          </p>
        </header>
        <div className="grid gap-8 lg:grid-cols-2">
          <WeeklyVideoCard item={videoOfTheWeek} />
          <WeeklyVideoCard item={lessonOfTheWeek} />
        </div>
      </div>

      <LearningBooth />
    </div>
  );
}
