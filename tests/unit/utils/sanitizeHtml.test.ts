import { describe, expect, it } from 'vitest';
import { sanitizeHtml, stripHtmlTags } from '@/utils/sanitizeHtml';

describe('sanitizeHtml', () => {
  it('preserves safe semantic formatting and links', () => {
    const html =
      '<p class="lead">Hello <strong>world</strong> <a href="https://example.com" rel="noopener">link</a></p>';
    const result = sanitizeHtml(html);
    expect(result).toContain('<p class="lead">');
    expect(result).toContain('<strong>world</strong>');
    expect(result).toContain('href="https://example.com"');
  });

  it('strips scripts, iframes, event handlers, and javascript: URLs', () => {
    const malicious =
      '<p>Safe</p><script>alert(1)</script><iframe src="https://evil.com"></iframe><img src="x" onerror="alert(2)"><a href="javascript:alert(3)">click</a>';
    const result = sanitizeHtml(malicious);
    expect(result).toContain('<p>Safe</p>');
    expect(result).not.toContain('<script');
    expect(result).not.toContain('<iframe');
    expect(result).not.toContain('onerror');
    expect(result).not.toContain('javascript:');
  });

  it('strips all tags cleanly with stripHtmlTags', () => {
    expect(stripHtmlTags('<p>Hello <strong>world</strong></p>').trim()).toBe('Hello world');
  });
});
