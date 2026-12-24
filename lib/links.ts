/**
 * Returns the href an external link may use, or null when it must not link.
 *
 * Spec: a url is usable only when it is present, parses as an absolute URL,
 * and uses https. Anything else (missing, empty, relative, malformed, http,
 * javascript:, data:) gives null.
 */
export function safeExternalHref(url: string | undefined): string | null {
    if (!url) return null;
    if (!URL.canParse(url)) return null;
    const parsed = new URL(url);
    return parsed.protocol === "https:" ? parsed.href : null;
}

/**
 * Spec: an href is internal when it is a same-origin path, meaning it starts
 * with a single "/". A protocol-relative "//host" address is external.
 */
export function isInternalHref(href: string): boolean {
    return href.startsWith("/") && !href.startsWith("//");
}

/**
 * Returns the href a link to one of this site's own pages may use, or null
 * when it must not link.
 *
 * Spec: a path is usable only when it is present, is internal by
 * `isInternalHref`, and still resolves to this site once a browser parses it.
 * Browsers read "\" as "/" and drop tabs and newlines, so "/\host" would
 * otherwise leave the site. Anything else gives null; a usable path comes back
 * unchanged.
 */
export function safeInternalHref(path: string | undefined): string | null {
    if (!path || !isInternalHref(path)) return null;
    const site = "https://site.invalid";
    if (!URL.canParse(path, site)) return null;
    return new URL(path, site).origin === site ? path : null;
}
