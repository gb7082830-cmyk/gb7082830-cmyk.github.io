# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability affecting **https://gb7082830-cmyk.github.io** or any public project showcased here, please report it privately via GitHub Security Advisories:

- https://github.com/gb7082830-cmyk/gb7082830-cmyk.github.io/security/advisories/new

Please do **not** open public issues for sensitive security flaws.

## Security Controls Implemented

- **HTTPS & HSTS**: Enforced by GitHub Pages (`https_enforced: true`, `Strict-Transport-Security: max-age=31556952`).
- **Strict Content Security Policy (CSP)**: Disallows inline scripts, inline styles, `object-src`, and arbitrary third-party origins; allows only self-hosted code, Google Fonts, and verified GitHub origins.
- **Referrer & Permissions**: `strict-origin-when-cross-origin` referrer policy and disabled sensitive browser APIs (`camera`, `microphone`, `geolocation`, `payment`, `usb`).
- **DOM & URL Hardening**: All dynamic URLs fetched from the GitHub REST API are validated as `https:` against an explicit allowlist of GitHub domains (`sanitizeHttpsUrl`). Email links are validated with a strict email pattern before generating `mailto:` links. No untrusted data is passed to `innerHTML`.
- **Reverse-Tabnabbing Protection**: All external `target="_blank"` links include `rel="noopener noreferrer"`.
- **Zero Secrets / Zero Backend**: Static client-only site with no API keys, cookies, trackers, or server-side database.
- **Automated CI Audit**: `.github/workflows/security-check.yml` checks JavaScript syntax, CSP presence, banned DOM sinks (`eval`, `new Function`, unsafe `innerHTML`), inline event handlers, and accidental secrets on every push and pull request.

## GitHub Pages Header Limitation

GitHub Pages does not allow custom HTTP response headers (such as `X-Frame-Options` or CSP `frame-ancestors`). If clickjacking/framing headers at the HTTP layer are required, place Cloudflare (or another reverse proxy/CDN) in front of the site to inject:

```text
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
```
