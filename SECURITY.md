# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability affecting **https://gb7082830-cmyk.github.io** or any public project showcased here, please report it privately via GitHub Security Advisories:

- https://github.com/gb7082830-cmyk/gb7082830-cmyk.github.io/security/advisories/new

Please do **not** open public issues for sensitive security flaws.

## Security Controls Implemented

### Browser & Client-Side Hardening (Live on GitHub Pages)
- **HTTPS & HSTS**: Enforced by GitHub Pages (`https_enforced: true`, `Strict-Transport-Security: max-age=31556952`).
- **Zero Cookies**: The portfolio sets zero cookies (`github.com` cookies such as `_octo` belong to GitHub.com itself, not `gb7082830-cmyk.github.io`).
- **Strict Content Security Policy (`<meta>`)**: Disallows inline scripts, inline styles, `object-src`, and arbitrary origins; restricts fonts, images, media, and API calls to explicit allowlisted HTTPS origins.
- **Anti-Clickjacking Guard**: `enforceTopWindow()` hides the document if framed inside a third-party `<iframe>`.
- **Referrer & Browser Permissions**: `strict-origin-when-cross-origin` referrer policy, `referrerpolicy="no-referrer"` on external assets/fetches, and disabled browser features (`accelerometer`, `autoplay`, `camera`, `display-capture`, `geolocation`, `gyroscope`, `magnetometer`, `microphone`, `midi`, `payment`, `usb`, `interest-cohort`).
- **DOM, URL & Fetch Hardening**:
  - `sanitizeHttpsUrl()` validates every dynamic GitHub API URL against `https:` and an explicit GitHub host allowlist.
  - `isValidEmail()` validates contact addresses before generating `mailto:` links.
  - `fetchJsonWithTimeout()` enforces `credentials: "omit"`, `referrerPolicy: "no-referrer"`, `mode: "cors"`, 6s timeout, and `application/json` content-type validation.
  - Static config objects are frozen (`Object.freeze`).
  - Zero inline `style=` attributes, zero `eval` / `new Function` / `document.write` / `outerHTML`, zero untrusted `innerHTML`, and `rel="noopener noreferrer"` on all external links.
- **RFC 9116 Disclosure**: `.well-known/security.txt` (served via `.nojekyll`) and `robots.txt`.

### Full HTTP Response Headers (Ready for Edge Hosting)
GitHub Pages does not allow custom HTTP response headers (`X-Frame-Options`, HTTP-layer `Permissions-Policy`, `COOP`, `CORP`, or HTTP-header `frame-ancestors`). Production configs are included for zero-config edge deployment:
- **`_headers`** — for **Cloudflare Pages** or **Netlify**
- **`vercel.json`** — for **Vercel**

Both inject `Strict-Transport-Security` (`preload`), HTTP-layer `Content-Security-Policy` (with `frame-ancestors 'none'`), `Permissions-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin`, `X-Permitted-Cross-Domain-Policies: none`, and `X-DNS-Prefetch-Control: off`.

### Repository & CI Protections
- **Private Vulnerability Reporting** and **Dependabot vulnerability alerts** enabled.
- **`.github/dependabot.yml`** keeps GitHub Actions pinned and updated weekly.
- **`.github/workflows/security-check.yml`** audits JS syntax, CSP, HTTP header configs (`_headers` and `vercel.json`), banned DOM sinks, inline handlers/styles, `rel="noopener noreferrer"`, `credentials: "omit"`, and secret patterns on every push and pull request.
