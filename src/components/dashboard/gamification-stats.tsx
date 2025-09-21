import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { userStats } from '@/lib/data';

export function GamificationStats() {
  const stats = [
    { title: 'Points', value: userStats.points, icon: '🏆' },
    { title: 'Streak', value: `${userStats.streak} Days`, icon: '🔥' },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <span className="text-2xl">{stat.icon}</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Badges</CardTitle>
          <span className="text-2xl">🏅</span>
        </CardHeader>
        <CardContent>
          <div className="flex -space-x-2">
            {userStats.badges.map((badge) => (
              <div
                key={badge.name}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-secondary text-primary border-2 border-card"
                title={badge.name}
              >
                <badge.icon className="w-5 h-5" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
