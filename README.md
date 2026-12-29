# gb7082830-cmyk — Apps Showcase & GitHub Portfolio

Zero-dependency static portfolio website matching the obsidian / emerald / cyan terminal theme of [`gb7082830-cmyk`](https://github.com/gb7082830-cmyk).

## Features

- **Featured Android Apps Showcase**: Cards for public APK releases (`REA Tools Native Android` and `FreeLLMAPI Android`) with direct APK downloads, preview images, `SHA256SUMS` link, and an embedded HTML5 demo video modal for `REA Tools`.
- **Live GitHub Portfolio**: Fetches public profile stats, repositories, and latest release asset sizes/download counts directly from the GitHub REST API, with a verified offline snapshot fallback so it works even offline or via `file://`.
- **Privacy-Safe**: Only `PUBLIC` repositories are displayed; private repositories are excluded.
- **Interactive Controls**: Search, category/language filter pills (`All`, `Apps / APKs`, `Java`, `TypeScript`, ...), sorting (`Recently Updated`, `Most Stars`, `Name`), copy-profile-URL button, responsive mobile nav, and persistent **Dark / Light** theme toggle.

## Preview Locally

```bash
python -m http.server 8080 --bind 127.0.0.1 --directory "/data/user/0/com.agy/files/download/portfolio"
```

Open `http://127.0.0.1:8080` in your browser.

## Deploy to GitHub Pages

Create a public repository named `gb7082830-cmyk.github.io`, push `index.html`, `styles.css`, `app.js`, and `README.md` to the `main` branch, and enable **Settings → Pages → Deploy from a branch (`main` / root)**. Your site will be live at `https://gb7082830-cmyk.github.io`.
