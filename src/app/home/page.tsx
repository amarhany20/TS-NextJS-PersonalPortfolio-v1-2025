/**
 * Home Page
 *
 * Main landing page composing all home sections.
 * Server component that renders portfolio content.
 *
 * Touchpoints:
 * - sections/home for all page sections
 */

import type { Metadata } from 'next';

import HomeSections from '@/sections/home';
import { SettingsService } from '@/server/services/SettingsService';
import { buildPersonWebSiteJsonLd, serializeJsonLd } from '@/server/server-utils/jsonLd';
import { buildPageMetadata } from '@/server/server-utils/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata('/home');
}

export default async function HomePage() {
  const settings = await SettingsService.getSiteContent();
  const jsonLd = buildPersonWebSiteJsonLd(settings);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <HomeSections />
    </>
  );
}
