'use client';

import { useState, useMemo } from 'react';
import { Search, Crosshair } from 'lucide-react';
import { opportunities } from '@/data/opportunities';
import type { OpportunityCategory } from '@/data/opportunities';
import { FilterTabs } from '@/components/filter-tabs';
import { OpportunityCard } from '@/components/opportunity-card';
import { StatsBar } from '@/components/stats-bar';

type FilterOption = 'all' | OpportunityCategory;

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [fitFilter, setFitFilter] = useState<'all' | 'high' | 'medium' | 'watch'>('all');
  const [sortBy, setSortBy] = useState<'default' | 'likelihood'>('default');

  const filtered = useMemo(() => {
    let results = opportunities.filter((opp) => {
      if (activeFilter !== 'all' && opp.category !== activeFilter) return false;
      if (fitFilter !== 'all' && opp.fitLevel !== fitFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          opp.name.toLowerCase().includes(q) ||
          opp.org.toLowerCase().includes(q) ||
          opp.focus.toLowerCase().includes(q) ||
          opp.fit.toLowerCase().includes(q)
        );
      }
      return true;
    });

    if (sortBy === 'likelihood') {
      results = [...results].sort((a, b) => b.likelihood - a.likelihood);
    }

    return results;
  }, [activeFilter, searchQuery, fitFilter, sortBy]);

  const counts = useMemo(() => ({
    all: opportunities.length,
    'tech-grant': opportunities.filter((o) => o.category === 'tech-grant').length,
    'crypto-grant': opportunities.filter((o) => o.category === 'crypto-grant').length,
    hackathon: opportunities.filter((o) => o.category === 'hackathon').length,
  }), []);

  const highFitCount = opportunities.filter((o) => o.fitLevel === 'high').length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-xl bg-amber-50 border border-amber-200">
              <Crosshair className="w-6 h-6 text-amber-600" />
            </div>
            <h1 className="text-3xl font-bold text-foreground tracking-tight">
              Grant Hunter
            </h1>
          </div>
          <p className="text-muted text-base ml-[52px]">
            Tech grants, crypto ecosystem grants, and hackathons for your projects
          </p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-8">
        {/* Stats */}
        <StatsBar
          techCount={counts['tech-grant']}
          cryptoCount={counts['crypto-grant']}
          hackathonCount={counts.hackathon}
          highFitCount={highFitCount}
        />

        {/* Filters Row */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <FilterTabs active={activeFilter} onChange={setActiveFilter} counts={counts} />

          <div className="flex items-center gap-3 w-full sm:w-auto">
            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="rounded-lg px-3 py-2 text-sm text-foreground bg-white border border-border cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple/20 focus:border-purple"
            >
              <option value="default">Default</option>
              <option value="likelihood">Best Odds First</option>
            </select>

            {/* Fit filter */}
            <select
              value={fitFilter}
              onChange={(e) => setFitFilter(e.target.value as typeof fitFilter)}
              className="rounded-lg px-3 py-2 text-sm text-foreground bg-white border border-border cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple/20 focus:border-purple"
            >
              <option value="all">All Fits</option>
              <option value="high">High Fit</option>
              <option value="medium">Medium Fit</option>
              <option value="watch">Watch</option>
            </select>

            {/* Search */}
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
              <input
                type="text"
                placeholder="Search opportunities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg pl-10 pr-4 py-2 text-sm text-foreground placeholder:text-slate-400 bg-white border border-border focus:outline-none focus:ring-2 focus:ring-purple/20 focus:border-purple"
              />
            </div>
          </div>
        </div>

        {/* Results */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((opp) => (
              <OpportunityCard key={opp.id} opportunity={opp} />
            ))}
          </div>
        ) : (
          <div className="glass-card rounded-2xl p-12 text-center">
            <p className="text-muted text-lg">No opportunities match your filters.</p>
            <button
              onClick={() => {
                setActiveFilter('all');
                setFitFilter('all');
                setSearchQuery('');
              }}
              className="mt-4 text-purple hover:text-purple-light text-sm font-medium cursor-pointer transition-colors"
            >
              Clear all filters
            </button>
          </div>
        )}

        {/* Footer */}
        <footer className="border-t border-border pt-6 text-center text-muted text-xs">
          Last scanned: March 12, 2026 &middot; Data sourced via Grant Hunter skill
        </footer>
      </main>
    </div>
  );
}
