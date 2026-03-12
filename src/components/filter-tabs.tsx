'use client';

import { clsx } from 'clsx';
import { Layers, Cpu, Coins, Trophy } from 'lucide-react';
import type { OpportunityCategory } from '@/data/opportunities';

type FilterOption = 'all' | OpportunityCategory;

const filters: { value: FilterOption; label: string; icon: typeof Layers }[] = [
  { value: 'all', label: 'All', icon: Layers },
  { value: 'tech-grant', label: 'Tech Grants', icon: Cpu },
  { value: 'crypto-grant', label: 'Crypto Grants', icon: Coins },
  { value: 'hackathon', label: 'Hackathons', icon: Trophy },
];

interface FilterTabsProps {
  active: FilterOption;
  onChange: (value: FilterOption) => void;
  counts: Record<FilterOption, number>;
}

export function FilterTabs({ active, onChange, counts }: FilterTabsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {filters.map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          onClick={() => onChange(value)}
          className={clsx(
            'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium cursor-pointer',
            'transition-all duration-200 border',
            active === value
              ? 'bg-foreground text-white border-foreground shadow-sm'
              : 'bg-white text-muted border-border hover:border-border-hover hover:text-foreground'
          )}
        >
          <Icon className="w-4 h-4" />
          {label}
          <span className={clsx(
            'text-xs px-1.5 py-0.5 rounded-full',
            active === value
              ? 'bg-white/20 text-white'
              : 'bg-slate-100 text-muted'
          )}>
            {counts[value]}
          </span>
        </button>
      ))}
    </div>
  );
}
