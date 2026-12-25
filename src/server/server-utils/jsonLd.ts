import type { Project } from '@/types/portfolio';
import type { SiteContent } from '@/types/settings';

/**
 * Safely serializes JSON-LD payloads for inline `<script type="application/ld+json">`
 * blocks by escaping `<` to prevent script-tag breakout.
 */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function buildPersonWebSiteJsonLd(settings: SiteContent): Record<string, unknown> {
  const siteUrl = settings.seo?.siteUrl?.replace(/\/$/, '') || undefined;
  const name = settings.profile?.fullName || settings.seo?.title || 'Portfolio';
  const sameAs = (settings.socialLinks ?? [])
    .map((link) => link.href)
    .filter((href) => /^https?:\/\//i.test(href));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        name,
        jobTitle: settings.profile?.title || undefined,
        description: settings.seo?.description || undefined,
        url: siteUrl,
        image: settings.profile?.photoUrl || undefined,
        sameAs: sameAs.length > 0 ? sameAs : undefined,
      },
      {
        '@type': 'WebSite',
        name: settings.seo?.title || name,
        url: siteUrl,
        description: settings.seo?.description || undefined,
      },
    ],
  };
}

export function buildCreativeWorkJsonLd(
  project: Project,
  settings: SiteContent,
): Record<string, unknown> {
  const siteUrl = settings.seo?.siteUrl?.replace(/\/$/, '');
  const projectUrl = siteUrl ? `${siteUrl}/portfolio/${project.slug}` : undefined;
  const authorName = settings.profile?.fullName || settings.seo?.title || undefined;
  const heroImage = project.gallery?.[0]?.image;

  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    headline: project.tagline || project.title,
    description: project.intro || project.summary || undefined,
    url: projectUrl,
    image: heroImage || undefined,
    keywords: project.stack?.length ? project.stack.join(', ') : undefined,
    author: authorName ? { '@type': 'Person', name: authorName } : undefined,
    dateModified: project.updatedAt || undefined,
  };
}
