'use client';

import { Cpu, Trophy, Sparkles, TrendingUp } from 'lucide-react';

interface StatsBarProps {
  techCount: number;
  hackathonCount: number;
  bestOddsCount: number;
  highFitCount: number;
}

export function StatsBar({ techCount, hackathonCount, bestOddsCount, highFitCount }: StatsBarProps) {
  const stats = [
    { label: 'Tech Grants', value: techCount, icon: Cpu, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Hackathons', value: hackathonCount, icon: Trophy, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Best Odds (4-5)', value: bestOddsCount, icon: TrendingUp, color: 'text-violet-600', bg: 'bg-violet-50' },
    { label: 'High Fit', value: highFitCount, icon: Sparkles, color: 'text-rose-600', bg: 'bg-rose-50' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {stats.map(({ label, value, icon: Icon, color, bg }) => (
        <div key={label} className="glass-card rounded-xl p-4 flex items-center gap-3">
          <div className={clsx(color, bg, 'p-2 rounded-lg')}>
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">{value}</p>
            <p className="text-xs text-muted">{label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function clsx(...args: (string | undefined)[]) {
  return args.filter(Boolean).join(' ');
}
