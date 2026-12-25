import { describe, expect, it } from 'vitest';

import {
  buildCreativeWorkJsonLd,
  buildPersonWebSiteJsonLd,
  serializeJsonLd,
} from '@/server/server-utils/jsonLd';
import type { Project } from '@/types/portfolio';
import type { SiteContent } from '@/types/settings';

describe('JSON-LD structured data helpers', () => {
  it('escapes < characters to prevent script tag breakout', () => {
    const serialized = serializeJsonLd({ name: '</script><script>alert(1)</script>' });
    expect(serialized).not.toContain('</script>');
    expect(serialized).toContain('\\u003c/script>');
  });

  it('builds Person + WebSite graph for home page', () => {
    const settings = {
      profile: { fullName: 'Jane Doe', title: 'Staff Engineer', photoUrl: '/avatar.png' },
      seo: {
        title: 'Jane Doe | Portfolio',
        description: 'Backend & Cloud Engineer',
        siteUrl: 'https://example.com/',
        keywords: [],
      },
      socialLinks: [
        { label: 'GitHub', href: 'https://github.com/janedoe' },
        { label: 'Email', href: 'mailto:jane@example.com' },
      ],
    } as unknown as SiteContent;

    const result = buildPersonWebSiteJsonLd(settings);
    const graph = result['@graph'] as Array<Record<string, unknown>>;

    expect(result['@context']).toBe('https://schema.org');
    expect(graph[0]['@type']).toBe('Person');
    expect(graph[0].name).toBe('Jane Doe');
    expect(graph[0].sameAs).toEqual(['https://github.com/janedoe']);
    expect(graph[1]['@type']).toBe('WebSite');
    expect(graph[1].url).toBe('https://example.com');
  });

  it('builds CreativeWork schema for portfolio project', () => {
    const project = {
      slug: 'cloud-platform',
      title: 'Cloud Platform',
      tagline: 'Multi-tenant infra',
      intro: 'Scalable API platform',
      stack: ['TypeScript', 'AWS'],
      gallery: [{ id: '1', image: 'https://example.com/img.png' }],
      updatedAt: '2026-12-25T00:00:00.000Z',
    } as unknown as Project;

    const settings = {
      profile: { fullName: 'Jane Doe' },
      seo: { siteUrl: 'https://example.com/' },
    } as unknown as SiteContent;

    const result = buildCreativeWorkJsonLd(project, settings);
    expect(result['@type']).toBe('CreativeWork');
    expect(result.url).toBe('https://example.com/portfolio/cloud-platform');
    expect(result.keywords).toBe('TypeScript, AWS');
    expect(result.image).toBe('https://example.com/img.png');
  });
});
