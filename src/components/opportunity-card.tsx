'use client';

import { useState } from 'react';
import { clsx } from 'clsx';
import {
  ExternalLink,
  Calendar,
  DollarSign,
  Target,
  Building2,
  Cpu,
  Coins,
  Trophy,
  Zap,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import type { Opportunity, OpportunityCategory, WinLikelihood } from '@/data/opportunities';
import { fitLevelColors, likelihoodLabels, likelihoodColors } from '@/data/opportunities';

const categoryIcons: Record<OpportunityCategory, typeof Cpu> = {
  'tech-grant': Cpu,
  'crypto-grant': Coins,
  'hackathon': Trophy,
};

const categoryBadgeColors: Record<OpportunityCategory, string> = {
  'tech-grant': 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  'crypto-grant': 'bg-violet-50 text-violet-700 border border-violet-200',
  'hackathon': 'bg-amber-50 text-amber-700 border border-amber-200',
};

const fitLevelColorsLight: Record<string, string> = {
  'high': 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  'medium': 'bg-amber-50 text-amber-700 border border-amber-200',
  'watch': 'bg-slate-100 text-slate-600 border border-slate-200',
};

const categoryLabelsShort: Record<OpportunityCategory, string> = {
  'tech-grant': 'Tech',
  'crypto-grant': 'Crypto',
  'hackathon': 'Hackathon',
};

const likelihoodBarColors: Record<WinLikelihood, string> = {
  1: 'bg-red-400',
  2: 'bg-orange-400',
  3: 'bg-amber-400',
  4: 'bg-emerald-400',
  5: 'bg-green-500',
};

const likelihoodTextColors: Record<WinLikelihood, string> = {
  1: 'text-red-600',
  2: 'text-orange-600',
  3: 'text-amber-600',
  4: 'text-emerald-600',
  5: 'text-green-600',
};

interface OpportunityCardProps {
  opportunity: Opportunity;
}

export function OpportunityCard({ opportunity }: OpportunityCardProps) {
  const [expanded, setExpanded] = useState(false);
  const CategoryIcon = categoryIcons[opportunity.category];

  return (
    <div className="glass-card rounded-2xl p-6 flex flex-col gap-4 group">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className={clsx(
              'inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full',
              categoryBadgeColors[opportunity.category]
            )}>
              <CategoryIcon className="w-3 h-3" />
              {categoryLabelsShort[opportunity.category]}
            </span>
            <span className={clsx(
              'text-xs font-medium px-2 py-0.5 rounded-full',
              fitLevelColorsLight[opportunity.fitLevel]
            )}>
              {opportunity.fitLevel === 'high' ? 'High Fit' :
               opportunity.fitLevel === 'medium' ? 'Medium Fit' : 'Watch'}
            </span>
          </div>
          <h3 className="text-lg font-semibold text-foreground truncate">
            {opportunity.name}
          </h3>
        </div>
        <a
          href={opportunity.url}
          target="_blank"
          rel="noopener noreferrer"
          className={clsx(
            'flex-shrink-0 p-2 rounded-xl cursor-pointer',
            'bg-violet-50 text-violet-600 border border-violet-200',
            'hover:bg-violet-100 hover:border-violet-300',
            'transition-all duration-200'
          )}
          aria-label={`Apply to ${opportunity.name}`}
        >
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
        <div className="flex items-center gap-2 text-muted">
          <Building2 className="w-4 h-4 flex-shrink-0 text-slate-400" />
          <span className="truncate">{opportunity.org}</span>
        </div>
        <div className="flex items-center gap-2">
          <DollarSign className="w-4 h-4 flex-shrink-0 text-emerald-500" />
          <span className="truncate font-medium text-emerald-700">{opportunity.amount}</span>
        </div>
        <div className="flex items-center gap-2 text-muted">
          <Calendar className="w-4 h-4 flex-shrink-0 text-slate-400" />
          <span className="truncate">{opportunity.deadline}</span>
        </div>
        <div className="flex items-center gap-2 text-muted">
          <Target className="w-4 h-4 flex-shrink-0 text-slate-400" />
          <span className="truncate">{opportunity.focus}</span>
        </div>
      </div>

      {/* Likelihood Meter */}
      <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-subtle-bg">
        <Zap className={clsx('w-4 h-4 flex-shrink-0', likelihoodTextColors[opportunity.likelihood])} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <span className={clsx('text-xs font-semibold', likelihoodTextColors[opportunity.likelihood])}>
              {likelihoodLabels[opportunity.likelihood]}
            </span>
            <span className="text-xs text-muted">{opportunity.likelihood}/5</span>
          </div>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((level) => (
              <div
                key={level}
                className={clsx(
                  'h-1.5 flex-1 rounded-full transition-colors',
                  level <= opportunity.likelihood
                    ? likelihoodBarColors[opportunity.likelihood]
                    : 'bg-slate-200'
                )}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Expandable reasoning */}
      <div className="border-t border-border pt-3">
        <p className="text-sm text-muted leading-relaxed">
          {opportunity.fit}
        </p>
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 mt-2 text-xs font-medium text-purple cursor-pointer hover:text-purple-light transition-colors"
        >
          {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          {expanded ? 'Hide reasoning' : 'Why this likelihood?'}
        </button>
        {expanded && (
          <p className="mt-2 text-xs text-muted leading-relaxed bg-subtle-bg rounded-lg p-3">
            {opportunity.likelihoodReason}
          </p>
        )}
      </div>
    </div>
  );
}
