(() => {
  "use strict";

  const GITHUB_USER = "gb7082830-cmyk";
  const GITHUB_API = `https://api.github.com/users/${GITHUB_USER}`;
  // Set your real freelance email here (left empty until provided).
  const CONTACT_EMAIL = "";

  // Verified snapshot of public GitHub data (offline fallback; hydrated live from GitHub API).
  const FALLBACK_PROFILE = {
    login: GITHUB_USER,
    avatar_url: "https://avatars.githubusercontent.com/u/359018482?v=4",
    html_url: `https://github.com/${GITHUB_USER}`,
    public_repos: 4,
    created_at: "2026-11-20T05:58:43Z",
  };

  const FEATURED_APPS = [
    {
      repo: "rea-tools-android",
      name: "REA Tools Native Android",
      packageId: "com.rea.tools",
      version: "v7.2.2",
      language: "Java",
      apkName: "REA-Tools.apk",
      apkSizeBytes: 79308885,
      downloads: 2,
      releasedAt: "2026-12-29T14:25:21Z",
      badge: "Pure Native · No Termux",
      summary:
        "100% native Android APK embedding the full rea-agents v7.2.0 suite with ARM64 Node.js v26.15.1, a dark Material dashboard, live LOG console, and zero WebView.",
      features: [
        "288 MCP tools & 231 CLI commands",
        "Embedded Node.js v26.15.1 (ARM64)",
        "Adaptive screen & device detection",
        "27 offline docs & skills bundled",
      ],
      previewUrl:
        "https://raw.githubusercontent.com/gb7082830-cmyk/rea-tools-android/main/docs/rea-tools-preview.png",
      demoVideoUrl:
        "https://github.com/gb7082830-cmyk/rea-tools-android/releases/download/v7.2.2/rea-tools-demo.mp4",
      apkUrl:
        "https://github.com/gb7082830-cmyk/rea-tools-android/releases/download/v7.2.2/REA-Tools.apk",
      releaseUrl:
        "https://github.com/gb7082830-cmyk/rea-tools-android/releases/tag/v7.2.2",
      repoUrl: "https://github.com/gb7082830-cmyk/rea-tools-android",
      checksumUrl: null,
    },
    {
      repo: "freellmapi-android",
      name: "FreeLLMAPI Android",
      packageId: "Local /v1 Router",
      version: "v0.16.91",
      language: "TypeScript",
      apkName: "freellmapi-0.16.91.apk",
      apkSizeBytes: 39679399,
      downloads: 4,
      releasedAt: "2026-12-29T12:53:53Z",
      badge: "Android + Desktop",
      summary:
        "Self-contained Android APK packaging of FreeLLMAPI — an OpenAI-compatible local LLM router aggregating free model tiers behind a single /v1 endpoint with no Termux required.",
      features: [
        "87 providers · 1,313 free endpoints",
        "Encrypted key storage & failover",
        "Per-key usage tracking (SQLite)",
        "SHA256SUMS & desktop releases",
      ],
      previewUrl:
        "https://raw.githubusercontent.com/gb7082830-cmyk/freellmapi-android/main/repo-assets/github-hero.png",
      demoVideoUrl: null,
      apkUrl:
        "https://github.com/gb7082830-cmyk/freellmapi-android/releases/download/v0.16.91/freellmapi-0.16.91.apk",
      releaseUrl:
        "https://github.com/gb7082830-cmyk/freellmapi-android/releases/tag/v0.16.91",
      repoUrl: "https://github.com/gb7082830-cmyk/freellmapi-android",
      checksumUrl:
        "https://github.com/gb7082830-cmyk/freellmapi-android/releases/download/v0.16.91/SHA256SUMS.txt",
    },
  ];

  const FALLBACK_REPOS = [
    {
      name: "rea-tools-android",
      description:
        "Pure native standalone Android APK for REA (rea-agents v7.2.0) — no WebView, no Termux, embedded ARM64 Node.js, auto device & adaptive screen detection.",
      html_url: "https://github.com/gb7082830-cmyk/rea-tools-android",
      language: "Java",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2026-12-29T14:08:27Z",
      topics: ["android", "apk", "nodejs", "mcp", "rea"],
      has_app: true,
    },
    {
      name: "freellmapi-android",
      description:
        "Self-contained Android APK packaging of FreeLLMAPI (local OpenAI-compatible LLM router, no Termux required).",
      html_url: "https://github.com/gb7082830-cmyk/freellmapi-android",
      language: "TypeScript",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2026-12-29T12:54:00Z",
      topics: ["android", "apk", "llm", "nodejs", "openai-compatible", "sqlite"],
      has_app: true,
    },
    {
      name: "gb7082830-cmyk",
      description:
        "GitHub profile README featuring custom animated terminal SVG cards, contribution snake, and 3D graph.",
      html_url: "https://github.com/gb7082830-cmyk/gb7082830-cmyk",
      language: "SVG",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2026-12-29T12:48:06Z",
      topics: ["profile", "svg"],
      has_app: false,
    },
    {
      name: "Testing",
      description: "Public sandbox repository for experiments and CI checks.",
      html_url: "https://github.com/gb7082830-cmyk/Testing",
      language: null,
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2026-11-30T02:06:11Z",
      topics: [],
      has_app: false,
    },
  ];

  const LANG_CLASSES = Object.freeze({
    Java: "lang-java",
    TypeScript: "lang-typescript",
    JavaScript: "lang-javascript",
    Kotlin: "lang-kotlin",
    Python: "lang-python",
    SVG: "lang-svg",
  });

  const ALLOWED_GITHUB_HOSTS = new Set([
    "github.com",
    "avatars.githubusercontent.com",
    "raw.githubusercontent.com",
    "objects.githubusercontent.com",
    "release-assets.githubusercontent.com",
  ]);

  const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

  function sanitizeHttpsUrl(rawUrl, fallback = "") {
    if (typeof rawUrl !== "string" || !rawUrl.trim()) return fallback;
    try {
      const parsed = new URL(rawUrl.trim());
      if (parsed.protocol !== "https:") return fallback;
      if (!ALLOWED_GITHUB_HOSTS.has(parsed.hostname)) return fallback;
      return parsed.toString();
    } catch {
      return fallback;
    }
  }

  function isValidEmail(email) {
    return typeof email === "string" && email.length <= 254 && EMAIL_RE.test(email.trim());
  }

  const state = {
    repos: [...FALLBACK_REPOS],
    apps: FEATURED_APPS.map((a) => ({ ...a })),
    activeFilter: "All",
    query: "",
    sort: "updated",
  };

  const $ = (sel) => document.querySelector(sel);

  function formatDate(iso) {
    if (!iso) return "—";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "—";
    return d.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
  }

  function formatMonthYear(iso) {
    if (!iso) return "—";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "—";
    return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
  }

  function formatMB(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return "";
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => {
      el.hidden = true;
    }, 2400);
  }

  async function copyText(text, label = "Copied to clipboard") {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.className = "sr-only";
      ta.setAttribute("readonly", "");
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(label);
    }
  }

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [key, val] of Object.entries(attrs)) {
      if (val == null || val === false) continue;
      if (key === "class") node.className = val;
      else if (key === "text") node.textContent = val;
      else if (key.startsWith("on") && typeof val === "function") {
        node.addEventListener(key.slice(2).toLowerCase(), val);
      } else {
        node.setAttribute(key, String(val));
      }
    }
    for (const child of children) {
      if (child == null) continue;
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    }
    return node;
  }

  function renderStats(profile) {
    const totalDownloads = state.apps.reduce((sum, a) => sum + (a.downloads || 0), 0);
    $("#stat-repos").textContent = String(profile.public_repos ?? state.repos.length);
    $("#stat-apps").textContent = String(state.apps.length);
    $("#stat-downloads").textContent = String(totalDownloads);
    $("#stat-joined").textContent = formatMonthYear(profile.created_at);
    const safeAvatar = sanitizeHttpsUrl(profile.avatar_url, FALLBACK_PROFILE.avatar_url);
    $("#profile-avatar").src = safeAvatar;
  }

  function renderApps() {
    const grid = $("#apps-grid");
    grid.innerHTML = "";

    for (const app of state.apps) {
      const img = el("img", {
        src: sanitizeHttpsUrl(app.previewUrl, ""),
        alt: `${app.name} preview`,
        loading: "lazy",
        referrerpolicy: "no-referrer",
      });
      img.addEventListener("error", () => {
        img.classList.add("is-hidden");
      });

      const actions = [
        el("a", {
          class: "btn btn-sm btn-primary",
          href: app.apkUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          text: `Download APK (${formatMB(app.apkSizeBytes)})`,
        }),
      ];

      if (app.demoVideoUrl) {
        actions.push(
          el("button", {
            class: "btn btn-sm btn-outline",
            type: "button",
            text: "▶ Watch Demo",
            onClick: () => openDemoModal(app),
          })
        );
      }

      actions.push(
        el("a", {
          class: "btn btn-sm btn-ghost",
          href: app.releaseUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          text: "Release Notes",
        }),
        el("a", {
          class: "btn btn-sm btn-ghost",
          href: app.repoUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          text: "Source ↗",
        })
      );

      if (app.checksumUrl) {
        actions.push(
          el("a", {
            class: "btn btn-sm btn-ghost",
            href: app.checksumUrl,
            target: "_blank",
            rel: "noopener noreferrer",
            text: "SHA256",
          })
        );
      }

      const card = el("article", { class: "app-card" }, [
        el("div", { class: "app-media" }, [
          img,
          el("span", { class: "app-badge", text: app.badge }),
        ]),
        el("div", { class: "app-content" }, [
          el("div", { class: "app-header" }, [
            el("div", {}, [
              el("h3", { text: app.name }),
              el("div", {
                class: "app-meta",
                text: `${app.version} · ${app.packageId} · ${app.language}`,
              }),
            ]),
          ]),
          el("p", { class: "app-summary", text: app.summary }),
          el(
            "ul",
            { class: "feature-list" },
            app.features.map((f) => el("li", { text: f }))
          ),
          el("div", { class: "app-metrics" }, [
            el("span", { text: `Released ${formatDate(app.releasedAt)}` }),
            el("span", { text: `${app.downloads} APK downloads` }),
            el("span", { text: app.apkName }),
          ]),
          el("div", { class: "app-actions" }, actions),
        ]),
      ]);

      grid.appendChild(card);
    }
  }

  function buildFilterPills() {
    const langs = new Set();
    for (const r of state.repos) {
      if (r.language) langs.add(r.language);
    }
    const filters = ["All", "Apps / APKs", ...Array.from(langs).sort()];
    if (!filters.includes(state.activeFilter)) state.activeFilter = "All";

    const container = $("#filter-pills");
    container.innerHTML = "";
    for (const label of filters) {
      const btn = el("button", {
        type: "button",
        role: "tab",
        "aria-selected": String(state.activeFilter === label),
        class: `pill${state.activeFilter === label ? " active" : ""}`,
        text: label,
        onClick: () => {
          state.activeFilter = label;
          buildFilterPills();
          renderRepos();
        },
      });
      container.appendChild(btn);
    }
  }

  function renderRepos() {
    const grid = $("#repos-grid");
    const empty = $("#repos-empty");
    const q = state.query.trim().toLowerCase();

    const filtered = state.repos.filter((repo) => {
      if (state.activeFilter === "Apps / APKs" && !repo.has_app) return false;
      if (
        state.activeFilter !== "All" &&
        state.activeFilter !== "Apps / APKs" &&
        repo.language !== state.activeFilter
      ) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        repo.name,
        repo.description || "",
        repo.language || "",
        ...(repo.topics || []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    filtered.sort((a, b) => {
      if (state.sort === "name") return a.name.localeCompare(b.name);
      if (state.sort === "stars") {
        return (b.stargazers_count || 0) - (a.stargazers_count || 0);
      }
      return new Date(b.updated_at || 0).getTime() - new Date(a.updated_at || 0).getTime();
    });

    grid.innerHTML = "";
    empty.hidden = filtered.length > 0;

    for (const repo of filtered) {
      const langClass = LANG_CLASSES[repo.language] || "lang-default";
      const safeRepoUrl = sanitizeHttpsUrl(repo.html_url, `https://github.com/${GITHUB_USER}`);
      const topics = (repo.topics || []).slice(0, 5);
      const card = el("article", { class: "repo-card" }, [
        el("div", { class: "repo-head" }, [
          el("h3", { class: "repo-name" }, [
            el("a", {
              href: safeRepoUrl,
              target: "_blank",
              rel: "noopener noreferrer",
              text: repo.name,
            }),
          ]),
          el("span", {
            class: "repo-kind",
            text: repo.has_app ? "APK Release" : "Public",
          }),
        ]),
        el("p", {
          class: "repo-desc",
          text: repo.description || "No description provided.",
        }),
        topics.length > 0
          ? el(
              "div",
              { class: "tag-row" },
              topics.map((t) => el("span", { class: "tag", text: t }))
            )
          : null,
        el("div", { class: "repo-foot" }, [
          el("span", {}, [
            el("span", {
              class: `lang-dot ${langClass}`,
              "aria-hidden": "true",
            }),
            repo.language || "Mixed",
          ]),
          el("span", {
            text: `★ ${repo.stargazers_count || 0} · ⑂ ${repo.forks_count || 0}`,
          }),
          el("span", { text: `Updated ${formatDate(repo.updated_at)}` }),
        ]),
      ]);
      grid.appendChild(card);
    }
  }

  function openDemoModal(app) {
    const modal = $("#demo-modal");
    const video = $("#demo-video");
    $("#demo-modal-title").textContent = `${app.name} — Demo`;
    $("#demo-caption").textContent = `${app.version} · ${app.apkName} (${formatMB(app.apkSizeBytes)})`;
    video.poster = app.previewUrl || "";
    video.src = app.demoVideoUrl;
    modal.hidden = false;
    $("#modal-close-btn").focus();
  }

  function closeDemoModal() {
    const modal = $("#demo-modal");
    const video = $("#demo-video");
    video.pause();
    video.removeAttribute("src");
    video.load();
    modal.hidden = true;
  }

  function initTheme() {
    const stored = localStorage.getItem("portfolio-theme");
    const prefersLight =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
    const theme = stored || (prefersLight ? "light" : "dark");
    applyTheme(theme);

    $("#theme-toggle").addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("portfolio-theme", next);
    });
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    $("#theme-icon").textContent = theme === "dark" ? "☀" : "☾";
  }

  function initMenuAndModal() {
    const menuBtn = $("#menu-toggle");
    const mobileNav = $("#mobile-nav");
    menuBtn.addEventListener("click", () => {
      const open = mobileNav.hidden;
      mobileNav.hidden = !open;
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });

    $("#modal-close-btn").addEventListener("click", closeDemoModal);
    $("#demo-modal").addEventListener("click", (e) => {
      if (e.target.dataset.closeModal === "true") closeDemoModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !$("#demo-modal").hidden) closeDemoModal();
    });

    $("#copy-profile-btn").addEventListener("click", (e) => {
      copyText(e.currentTarget.dataset.copy, "GitHub profile URL copied!");
    });
  }

  function enforceTopWindow() {
    try {
      if (window.self !== window.top) {
        document.documentElement.classList.add("is-hidden");
        return false;
      }
    } catch {
      document.documentElement.classList.add("is-hidden");
      return false;
    }
    return true;
  }

  async function fetchJsonWithTimeout(url, ms = 6000) {
    const ctrl = new AbortController();
    const timer = window.setTimeout(() => ctrl.abort(), ms);
    try {
      const res = await fetch(url, {
        signal: ctrl.signal,
        credentials: "omit",
        referrerPolicy: "no-referrer",
        mode: "cors",
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const contentType = (res.headers.get("content-type") || "").toLowerCase();
      if (!contentType.includes("application/json")) {
        throw new Error("Unexpected content-type");
      }
      return await res.json();
    } finally {
      window.clearTimeout(timer);
    }
  }

  async function hydrateFromGitHub() {
    const badge = $("#sync-status");
    const appRepoSet = new Set(FEATURED_APPS.map((a) => a.repo));

    try {
      const [profile, repos] = await Promise.all([
        fetchJsonWithTimeout(GITHUB_API),
        fetchJsonWithTimeout(`${GITHUB_API}/repos?per_page=100&sort=updated`),
      ]);

      if (Array.isArray(repos) && repos.length > 0) {
        state.repos = repos
          .filter((r) => !r.private && !r.archived)
          .map((r) => ({
            name: r.name,
            description: r.description,
            html_url: sanitizeHttpsUrl(r.html_url, `https://github.com/${GITHUB_USER}`),
            language: r.language || (r.name === GITHUB_USER ? "SVG" : null),
            stargazers_count: r.stargazers_count || 0,
            forks_count: r.forks_count || 0,
            updated_at: r.updated_at,
            topics: Array.isArray(r.topics) ? r.topics : [],
            has_app: appRepoSet.has(r.name),
          }));
      }

      // Refresh latest release download counts & APK sizes for featured apps
      const releaseResults = await Promise.allSettled(
        state.apps.map((app) =>
          fetchJsonWithTimeout(`https://api.github.com/repos/${GITHUB_USER}/${app.repo}/releases/latest`)
        )
      );

      releaseResults.forEach((result, idx) => {
        if (result.status !== "fulfilled" || !result.value) return;
        const rel = result.value;
        const app = state.apps[idx];
        const apkAsset = (rel.assets || []).find((a) => typeof a.name === "string" && a.name.endsWith(".apk"));
        const demoAsset = (rel.assets || []).find((a) => typeof a.name === "string" && a.name.endsWith(".mp4"));
        const shaAsset = (rel.assets || []).find((a) => typeof a.name === "string" && /sha256/i.test(a.name));
        if (rel.tag_name) app.version = String(rel.tag_name);
        if (rel.html_url) app.releaseUrl = sanitizeHttpsUrl(rel.html_url, app.releaseUrl);
        if (rel.published_at) app.releasedAt = rel.published_at;
        if (apkAsset) {
          app.apkName = apkAsset.name;
          app.apkUrl = sanitizeHttpsUrl(apkAsset.browser_download_url, app.apkUrl);
          app.apkSizeBytes = apkAsset.size;
          app.downloads = apkAsset.download_count || 0;
        }
        if (demoAsset) app.demoVideoUrl = sanitizeHttpsUrl(demoAsset.browser_download_url, app.demoVideoUrl);
        if (shaAsset) app.checksumUrl = sanitizeHttpsUrl(shaAsset.browser_download_url, app.checksumUrl);
      });

      renderStats(profile);
      renderContact(profile.email || CONTACT_EMAIL);
      renderApps();
      buildFilterPills();
      renderRepos();
      badge.textContent = "Live from GitHub";
    } catch {
      badge.textContent = "Offline snapshot";
    }
  }

  function renderContact(email) {
    const cleaned = (email || "").trim();
    const emailLink = $("#contact-email-link");
    const copyBtn = $("#copy-email-btn");
    const footerLink = $("#footer-email-link");
    const metaText = $("#contact-email-text");

    if (!isValidEmail(cleaned)) {
      emailLink.hidden = true;
      copyBtn.hidden = true;
      footerLink.hidden = true;
      metaText.textContent = "Connect via GitHub for freelance inquiries.";
      return;
    }

    const mailHref = `mailto:${encodeURIComponent(cleaned)}?subject=${encodeURIComponent("Freelance Inquiry — Android / AI Project")}`;
    emailLink.href = mailHref;
    emailLink.textContent = "Email Me";
    emailLink.hidden = false;

    footerLink.href = mailHref;
    footerLink.hidden = false;

    copyBtn.hidden = false;
    copyBtn.onclick = () => copyText(cleaned, `Copied ${cleaned}`);

    metaText.textContent = cleaned;
  }

  function init() {
    if (!enforceTopWindow()) return;
    initTheme();
    initMenuAndModal();
    renderStats(FALLBACK_PROFILE);
    renderContact(CONTACT_EMAIL);
    renderApps();
    buildFilterPills();
    renderRepos();

    $("#repo-search").addEventListener("input", (e) => {
      state.query = e.target.value;
      renderRepos();
    });
    $("#repo-sort").addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderRepos();
    });

    hydrateFromGitHub();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
