'use client';

import { useMemo, type ComponentType } from 'react';
import { Globe, Link as LinkIcon, Mail, MessageCircle, PenSquare, Phone } from 'lucide-react';
import { Github, Linkedin, Youtube } from '@/components/ui/BrandIcons';
import type { LinkItem } from '@/types/settings';

type IconComponent = ComponentType<{ size?: number; className?: string }>;

const ICON_MAP: Record<string, IconComponent> = {
  Github,
  Linkedin,
  Youtube,
  MessageCircle,
  Mail,
  PenSquare,
  Phone,
  Globe,
  Link: LinkIcon,
};

const ICON_HINTS: Array<{ pattern: RegExp; icon: string }> = [
  { pattern: /github/i, icon: 'Github' },
  { pattern: /linkedin/i, icon: 'Linkedin' },
  { pattern: /youtube|video/i, icon: 'Youtube' },
  { pattern: /whatsapp|wa\.me/i, icon: 'MessageCircle' },
  { pattern: /mail|email/i, icon: 'Mail' },
  { pattern: /medium|blog/i, icon: 'PenSquare' },
  { pattern: /website|portfolio|ammarhany/i, icon: 'Globe' },
];

const COLOR_HINTS: Record<string, string> = {
  github: 'var(--foreground)',
  linkedin: '#0A66C2',
  youtube: '#FF0000',
  whatsapp: '#25D366',
  email: 'var(--accent-primary)',
  website: 'var(--accent-secondary)',
};

interface SocialLinksProps {
  links: LinkItem[];
}

function guessIconName(link: LinkItem): string {
  const label = link.label ?? '';
  const href = link.href ?? '';
  for (const hint of ICON_HINTS) {
    if (hint.pattern.test(label) || hint.pattern.test(href)) {
      return hint.icon;
    }
  }
  if (/^mailto:/i.test(href)) return 'Mail';
  if (/^tel:/i.test(href)) return 'Phone';
  return 'Link';
}

function resolveBrandColor(label?: string, href?: string): string {
  const text = `${label ?? ''} ${href ?? ''}`.toLowerCase();
  if (text.includes('github')) return COLOR_HINTS.github;
  if (text.includes('linkedin')) return COLOR_HINTS.linkedin;
  if (text.includes('youtube')) return COLOR_HINTS.youtube;
  if (text.includes('whatsapp') || text.includes('wa.me')) return COLOR_HINTS.whatsapp;
  if (text.includes('mail') || text.includes('mailto:')) return COLOR_HINTS.email;
  if (text.includes('website') || text.includes('portfolio')) return COLOR_HINTS.website;
  return 'var(--text-secondary)';
}

export default function SocialLinks({ links }: SocialLinksProps) {
  const data = useMemo(() => links.filter((link) => Boolean(link?.href)), [links]);

  if (!data.length) {
    return null;
  }

  return (
    <div className="space-y-2">
      <h3 className="text-[10px] font-semibold text-[var(--text-secondary)] uppercase tracking-wider text-center mb-3">
        Connect
      </h3>
      <div className="flex flex-col items-center gap-2">
        {data.map((link) => {
          const iconName = guessIconName(link);
          const Icon = ICON_MAP[iconName] ?? LinkIcon;
          const aria = link.label || 'link';
          const href = link.href;
          const isExternal =
            /^https?:/i.test(href) ||
            href.startsWith('mailto:') ||
            href.includes('wa.me') ||
            href.startsWith('tel:');
          const brand = resolveBrandColor(link.label, href);

          return (
            <a
              key={href}
              href={href}
              aria-label={aria}
              title={aria}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-[var(--accent-muted)] transition-all duration-200 group"
            >
              <span style={{ color: brand }} className="group-hover:scale-110 transition-transform">
                <Icon size={16} />
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
