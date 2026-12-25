'use client';

import Link from 'next/link';
import { useState } from 'react';

const DEFAULT_VISIBLE_COUNT = 12;

interface StackFilterChipsProps {
  stacks: string[];
  activeStack: string | null;
}

/**
 * Interactive chip bar showing the top most-used technologies by default
 * with a clean toggle to expand or collapse the full stack list.
 */
export function StackFilterChips({ stacks, activeStack }: StackFilterChipsProps) {
  const [expanded, setExpanded] = useState(false);

  const normalizedActive = activeStack?.toLowerCase().trim() ?? null;
  const hasOverflow = stacks.length > DEFAULT_VISIBLE_COUNT;

  const visibleStacks = expanded
    ? stacks
    : (() => {
        const top = stacks.slice(0, DEFAULT_VISIBLE_COUNT);
        if (
          normalizedActive &&
          !top.includes(normalizedActive) &&
          stacks.includes(normalizedActive)
        ) {
          return [...top, normalizedActive];
        }
        return top;
      })();

  const hiddenCount = stacks.length - visibleStacks.length;

  return (
    <nav aria-label="Filter projects by technology" className="flex flex-wrap items-center gap-2">
      <FilterChip href="/portfolio" active={normalizedActive === null}>
        All
      </FilterChip>

      {visibleStacks.map((stack) => (
        <FilterChip
          key={stack}
          href={
            normalizedActive === stack
              ? '/portfolio'
              : `/portfolio?stack=${encodeURIComponent(stack)}`
          }
          active={normalizedActive === stack}
        >
          {stack}
        </FilterChip>
      ))}

      {hasOverflow && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="rounded-md border border-dashed border-[var(--border)] px-3 py-1 text-xs font-medium text-[var(--accent-primary)] transition hover:border-[var(--accent-primary)]/50 hover:bg-[var(--accent-primary)]/10"
        >
          {expanded ? 'Show fewer' : `+${hiddenCount} more`}
        </button>
      )}
    </nav>
  );
}

function FilterChip({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`rounded-md border px-3 py-1 text-xs font-medium transition ${
        active
          ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]/15 text-[var(--accent-primary)]'
          : 'border-[var(--border)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--accent-primary)]/30 hover:text-[var(--foreground)]'
      }`}
      aria-current={active ? 'true' : undefined}
    >
      {children}
    </Link>
  );
}
