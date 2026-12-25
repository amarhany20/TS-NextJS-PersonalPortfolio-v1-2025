'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search, Star, X } from 'lucide-react';

interface PortfolioSearchBarProps {
  initialQuery: string;
  featuredOnly: boolean;
  totalCount: number;
  filteredCount: number;
}

export function PortfolioSearchBar({
  initialQuery,
  featuredOnly,
  totalCount,
  filteredCount,
}: PortfolioSearchBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const updateParams = (nextQuery: string, nextFeatured: boolean) => {
    const params = new URLSearchParams(searchParams.toString());
    const trimmed = nextQuery.trim();
    if (trimmed) {
      params.set('q', trimmed);
    } else {
      params.delete('q');
    }

    if (nextFeatured) {
      params.set('featured', '1');
    } else {
      params.delete('featured');
    }

    const qs = params.toString();
    router.replace(qs ? `/portfolio?${qs}` : '/portfolio', { scroll: false });
  };

  useEffect(() => {
    if (query.trim() === initialQuery.trim()) return;
    const handle = window.setTimeout(() => {
      updateParams(query, featuredOnly);
    }, 220);
    return () => window.clearTimeout(handle);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
      <div className="relative flex-1 max-w-md">
        <Search
          size={16}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search projects by name, summary, or tech..."
          aria-label="Search portfolio projects"
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--card-bg)] py-2 pl-9 pr-9 text-sm text-foreground outline-none transition-colors focus:border-[var(--accent-primary)] placeholder:text-[var(--text-secondary)]/70"
        />
        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              updateParams('', featuredOnly);
            }}
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-[var(--text-secondary)] hover:text-foreground"
          >
            <X size={14} />
          </button>
        ) : null}
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-3">
        <span className="text-xs text-[var(--text-secondary)]">
          Showing <span className="font-semibold text-foreground">{filteredCount}</span> of{' '}
          {totalCount}
        </span>
        <button
          type="button"
          onClick={() => updateParams(query, !featuredOnly)}
          aria-pressed={featuredOnly}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
            featuredOnly
              ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]/15 text-[var(--accent-primary)]'
              : 'border-[var(--border)] bg-[var(--card-bg)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)]/60 hover:text-foreground'
          }`}
        >
          <Star size={14} className={featuredOnly ? 'fill-current' : ''} />
          <span>Featured only</span>
        </button>
      </div>
    </div>
  );
}
