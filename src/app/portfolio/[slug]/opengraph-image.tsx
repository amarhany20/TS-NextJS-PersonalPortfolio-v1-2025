import { ImageResponse } from 'next/og';

import { PortfolioService } from '@/server/services/PortfolioService';
import { SettingsService } from '@/server/services/SettingsService';
import { getThemeById } from '@/themes';

export const dynamic = 'force-dynamic';
export const alt = 'Portfolio Project Case Study';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let projectTitle = 'Portfolio Case Study';
  let tagline = 'Engineering & Production Architecture';
  let role = '';
  let stack: string[] = [];
  let ownerName = 'Portfolio';
  let bg = '#111216';
  let fg = '#f5f5f7';
  let accent = '#ffd600';
  let secondary = '#058ddb';
  let muted = '#22242b';
  let textMuted = '#bdbdbd';

  try {
    const [project, settings] = await Promise.all([
      PortfolioService.getProjectBySlug(slug),
      SettingsService.getSiteContent(),
    ]);

    if (project && project.published && project.visibility === 'public') {
      projectTitle = project.title;
      tagline = project.tagline || project.intro || tagline;
      role = project.role || '';
      stack = (project.stack ?? []).slice(0, 6);
    }

    ownerName = settings.profile?.fullName || settings.seo?.title || ownerName;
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
    // Fallback to clean defaults
  }

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '60px 72px',
        background: bg,
        color: fg,
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div
          style={{
            display: 'flex',
            padding: '8px 18px',
            borderRadius: '999px',
            background: muted,
            border: `1px solid ${accent}44`,
            color: accent,
            fontSize: 19,
            fontWeight: 700,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
          }}
        >
          Case Study
        </div>
        <div style={{ fontSize: 22, color: textMuted, fontWeight: 600 }}>{ownerName}</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div
          style={{
            fontSize: 58,
            fontWeight: 800,
            lineHeight: 1.12,
            color: fg,
            letterSpacing: '-0.02em',
          }}
        >
          {projectTitle}
        </div>
        <div
          style={{
            fontSize: 28,
            fontWeight: 500,
            lineHeight: 1.35,
            color: textMuted,
            maxWidth: '980px',
          }}
        >
          {tagline}
        </div>
        {role ? (
          <div style={{ fontSize: 22, fontWeight: 600, color: secondary }}>{role}</div>
        ) : null}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        {stack.map((tech) => (
          <div
            key={tech}
            style={{
              padding: '9px 16px',
              borderRadius: '10px',
              background: muted,
              border: `1px solid ${secondary}44`,
              color: fg,
              fontSize: 19,
              fontWeight: 500,
            }}
          >
            {tech}
          </div>
        ))}
      </div>
    </div>,
    { ...size },
  );
}
