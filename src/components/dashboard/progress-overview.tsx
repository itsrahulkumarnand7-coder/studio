import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { userStats } from '@/lib/data';

export function ProgressOverview() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Progress</CardTitle>
        <CardDescription>You have completed {userStats.progress}% of all lessons.</CardDescription>
      </CardHeader>
      <CardContent>
        <Progress value={userStats.progress} className="w-full" />
      </CardContent>
    </Card>
  );
}
