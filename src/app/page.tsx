import { GamificationStats } from '@/components/dashboard/gamification-stats';
import { ProgressOverview } from '@/components/dashboard/progress-overview';

export default function Home() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Welcome back, Learner!
        </h1>
        <p className="text-muted-foreground">
          Let&apos;s continue your Java journey.
        </p>
      </div>

      <GamificationStats />
      <ProgressOverview />
    </div>
  );
}
