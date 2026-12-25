import { ImageResponse } from 'next/og';

import { SettingsService } from '@/server/services/SettingsService';
import { getThemeById } from '@/themes';

export const dynamic = 'force-dynamic';
export const alt = 'Portfolio OpenGraph Preview';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  let title = 'Personal Portfolio';
  let subtitle = 'Engineering, Architecture & Case Studies';
  let siteHost = '';
  let skills: string[] = [];
  let bg = '#111216';
  let fg = '#f5f5f7';
  let accent = '#ffd600';
  let secondary = '#058ddb';
  let muted = '#22242b';
  let textMuted = '#bdbdbd';

  try {
    const settings = await SettingsService.getSiteContent();
    title = settings.profile?.fullName || settings.seo?.title || title;
    subtitle = settings.profile?.title || settings.hero?.subtitle || subtitle;
    skills = (settings.coreSkills ?? []).slice(0, 5);
    if (settings.seo?.siteUrl) {
      try {
        siteHost = new URL(settings.seo.siteUrl).hostname;
      } catch {
        siteHost = settings.seo.siteUrl;
      }
    }
    const theme = getThemeById(settings.theme?.id);
    if (theme) {
      bg = theme.tokens.background;
      fg = theme.tokens.foreground;
      accent = theme.tokens.accentPrimary;
      secondary = theme.tokens.accentSecondary;
      muted = theme.tokens.cardBg;
      textMuted = theme.tokens.textSecondary;
    }
  } catch {
    // Fallback to clean default palette
  }

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '64px 72px',
        background: bg,
        color: fg,
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '8px 18px',
            borderRadius: '999px',
            background: muted,
            border: `1px solid ${accent}44`,
            color: accent,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
          }}
        >
          Portfolio
        </div>
        {siteHost ? (
          <div style={{ fontSize: 22, color: textMuted, fontWeight: 500 }}>{siteHost}</div>
        ) : null}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            lineHeight: 1.08,
            color: accent,
            letterSpacing: '-0.02em',
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 34,
            fontWeight: 600,
            lineHeight: 1.3,
            color: secondary,
            maxWidth: '960px',
          }}
        >
          {subtitle}
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
        {skills.map((skill) => (
          <div
            key={skill}
            style={{
              padding: '10px 18px',
              borderRadius: '10px',
              background: muted,
              color: fg,
              fontSize: 20,
              fontWeight: 500,
            }}
          >
            {skill}
          </div>
        ))}
      </div>
    </div>,
    { ...size },
  );
}
