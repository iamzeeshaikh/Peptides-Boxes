/**
 * A deliberately tiny inline formatter for authored body copy.
 *
 * Supported syntax:
 *   **bold**              → <strong>
 *   [anchor](/some-path/) → <a href="/some-path/">
 *
 * Everything is HTML-escaped first, so nothing in the content files can
 * inject markup. Only site-relative paths are accepted as link targets, and
 * they must carry a trailing slash — the same rule the rest of the site
 * enforces — so a typo fails the build rather than producing a redirect.
 */

const ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (ch) => ESCAPES[ch]!);
}

const LINK_PATTERN = /\[([^\]]+)\]\(([^)]+)\)/g;
const BOLD_PATTERN = /\*\*([^*]+)\*\*/g;

/** Collected at module scope so the link audit script can read the plan. */
const collectedLinks: Array<{ href: string; anchor: string }> = [];

function assertInternalPath(href: string, anchor: string): void {
  if (!href.startsWith('/')) {
    throw new Error(`Internal link must start with "/": got "${href}" (anchor: "${anchor}")`);
  }
  if (!href.endsWith('/')) {
    throw new Error(`Internal link must end with "/": got "${href}" (anchor: "${anchor}")`);
  }
  if (href.includes('//')) {
    throw new Error(`Malformed internal link: "${href}"`);
  }
}

/**
 * Renders a single authored paragraph to HTML.
 * The result is safe to place inside `set:html`.
 */
export function renderRich(text: string): string {
  let html = escapeHtml(text);

  html = html.replace(LINK_PATTERN, (_match, anchor: string, href: string) => {
    assertInternalPath(href, anchor);
    collectedLinks.push({ href, anchor });
    // `data-ctx` marks this as a contextual in-copy link so the internal link
    // audit can separate authored prose links from navigation and CTAs.
    return `<a href="${href}" data-ctx>${anchor}</a>`;
  });

  html = html.replace(BOLD_PATTERN, (_match, inner: string) => `<strong>${inner}</strong>`);

  return html;
}

/** Strips the inline syntax, for meta descriptions and plain-text contexts. */
export function toPlainText(text: string): string {
  return text.replace(LINK_PATTERN, '$1').replace(BOLD_PATTERN, '$1');
}

/** Every contextual link the build has rendered so far. Used by the audit. */
export function getCollectedLinks(): ReadonlyArray<{ href: string; anchor: string }> {
  return collectedLinks;
}
