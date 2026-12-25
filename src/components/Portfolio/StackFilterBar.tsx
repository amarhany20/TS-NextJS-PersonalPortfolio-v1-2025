/**
 * Server component wrapper for the portfolio technology filter bar.
 * Computes stack frequency across published projects (most-used first)
 * and delegates compact expand/collapse rendering to `StackFilterChips`.
 */

import type { Project } from '@/types/portfolio';
import { StackFilterChips } from './StackFilterChips';

export function StackFilterBar({
  projects,
  activeStack,
}: {
  projects: Project[];
  activeStack: string | null;
}) {
  const stacks = getUniqueStacksByFrequency(projects);

  if (stacks.length === 0) {
    return null;
  }

  return <StackFilterChips stacks={stacks} activeStack={activeStack} />;
}

/**
 * Collects unique stack values from all published projects, sorted by
 * usage frequency descending (alphabetical tie-breaker) and lowercased.
 */
function getUniqueStacksByFrequency(projects: Project[]): string[] {
  const counts = new Map<string, number>();
  for (const project of projects) {
    const projectSeen = new Set<string>();
    for (const technology of project.stack) {
      const normalized = technology.toLowerCase().trim();
      if (normalized && !projectSeen.has(normalized)) {
        projectSeen.add(normalized);
        counts.set(normalized, (counts.get(normalized) ?? 0) + 1);
      }
    }
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name]) => name);
}

/**
 * Filters a list of projects to those whose `stack` array includes
 * a value matching `stackName` (case-insensitive).
 */
export function filterProjectsByStack(projects: Project[], stackName: string): Project[] {
  const normalized = stackName.toLowerCase().trim();
  if (!normalized) {
    return projects;
  }
  return projects.filter((project) =>
    project.stack.some((technology) => technology.toLowerCase().trim() === normalized),
  );
}
