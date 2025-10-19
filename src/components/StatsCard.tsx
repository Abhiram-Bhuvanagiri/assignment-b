import { Card } from '@/components/ui/card';
import { ProductivityStats } from '@/types/mood';
import { TrendingUp, Target, Flame, CheckCircle2 } from 'lucide-react';

interface StatsCardProps {
  stats: ProductivityStats;
}

export const StatsCard = ({ stats }: StatsCardProps) => {
  const statItems = [
    {
      icon: CheckCircle2,
      label: 'Completed',
      value: stats.tasksCompleted,
      color: 'text-green-600',
    },
    {
      icon: Target,
      label: 'Total Tasks',
      value: stats.totalTasks,
      color: 'text-blue-600',
    },
    {
      icon: Flame,
      label: 'Day Streak',
      value: stats.currentStreak,
      color: 'text-orange-600',
    },
    {
      icon: TrendingUp,
      label: 'Completion',
      value: `${Math.round(stats.completionRate * 100)}%`,
      color: 'text-purple-600',
    },
  ];

  return (
    <Card className="glass-card p-6 animate-fade-in">
      <h2 className="text-2xl font-bold mb-4">Productivity Stats</h2>
      <div className="grid grid-cols-2 gap-4">
        {statItems.map((item, index) => (
          <div
            key={item.label}
            className="flex flex-col items-center p-4 rounded-xl bg-background/50 hover:bg-background/70 transition-colors animate-scale-in"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <item.icon className={`h-8 w-8 mb-2 ${item.color}`} />
            <div className="text-3xl font-bold mb-1">{item.value}</div>
            <div className="text-sm text-muted-foreground">{item.label}</div>
          </div>
        ))}
      </div>
    </Card>
  );
};
