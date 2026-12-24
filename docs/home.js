(() => {
  const I18N = {
    "zh-CN": {
      title: "Iwan Lebron (@iwanlebron) — Gopher & Builder",
      "nav.products": "产品",
      "nav.projects": "开源项目",
      "nav.stack": "技术栈",
      "hero.intro":
        "一名专注后端、音视频与系统工具的 Gopher。平时写 Go、折腾 Linux 与 FFmpeg，也用 Tauri + Rust 做顺手的 macOS 小工具。",
      "hero.ctaProducts": "查看我的产品",
      "products.title": "产品",
      "products.sub": "为日常开发与系统运维打造的小而美的开源产品。",
      "mmp.tagline": "macOS 菜单栏监控、磁盘分析与开发工具箱",
      "mmp.desc":
        "适用于 Apple Silicon 和 Intel Mac：顶部菜单栏实时展示网速、CPU、内存、GPU 和温度；主窗口内置硬件曲线、进程监控、并发磁盘分析（支持多根目录缓存复用与安全移入废纸篓）、网络测速，以及 Homebrew、Docker 与 Codex / Antigravity 用量面板。",
      "mmp.site": "打开产品官网",
      "mmp.download": "下载 DMG",
      "wd.tagline": "市场情绪、美联储周期与多市场成交额研究看板",
      "wd.desc":
        "面向移动与桌面端的投资研究 PWA：集成美股/加密恐慌贪婪指数、纽约联储利率与加降息周期追踪、A股/港股/美股/加密四大市场成交额历史、12 项宏观指标速查，以及 CRCL / GOOGL / 0700.HK 公开数据看板。",
      "wd.site": "打开产品官网",
      "wd.demo": "在线预览",
      "wd.m1": "恐慌贪婪指数",
      "wd.m2": "美联储利率周期",
      "wd.m3": "四大市场成交额",
      "wd.m4": "重点观察标的",
      "projects.title": "开源项目",
      "projects.sub": "来自 GitHub 的公开仓库，以 Go 音视频、协议与基础设施为主。",
      "filter.all": "全部",
      "filter.media": "音视频",
      "filter.infra": "分布式/存储",
      "filter.tools": "协议/工具",
      "stack.title": "技术栈",
      "stack.lang": "编程语言",
      "stack.data": "数据与中间件",
      "stack.infra": "基础设施与音视频",
    },
    en: {
      title: "Iwan Lebron (@iwanlebron) — Gopher & Builder",
      "nav.products": "Products",
      "nav.projects": "Open Source",
      "nav.stack": "Stack",
      "hero.intro":
        "Gopher focused on backend systems, media pipelines, and developer tooling. Mostly writing Go with Linux and FFmpeg—and building native-feeling macOS tools with Tauri and Rust.",
      "hero.ctaProducts": "View Products",
      "products.title": "Products",
      "products.sub": "Small, focused open-source tools built for daily engineering work.",
      "mmp.tagline": "macOS menu bar monitor, disk analyzer & dev toolkit",
      "mmp.desc":
        "For Apple Silicon and Intel Macs: live menu bar network, CPU, memory, GPU, and temperature readouts. Open the main window for hardware charts, process monitoring, parallel disk analysis with cache reuse, speed tests, Homebrew, Docker, and Codex / Antigravity quota tracking.",
      "mmp.site": "Product Website",
      "mmp.download": "Download DMG",
      "wd.tagline": "Market sentiment, Fed cycle & multi-market turnover PWA",
      "wd.desc":
        "A mobile-first investment research PWA combining US/Crypto Fear & Greed indices, NY Fed policy cycle tracking, CN/HK/US/Crypto turnover history, a 12-indicator macro guide, and public research dashboards for CRCL, GOOGL, and 0700.HK.",
      "wd.site": "Product Website",
      "wd.demo": "Live Demo",
      "wd.m1": "Sentiment Index",
      "wd.m2": "Fed Rate Cycle",
      "wd.m3": "Market Turnover",
      "wd.m4": "Core Watchlist",
      "projects.title": "Open Source",
      "projects.sub": "Public repositories on GitHub, primarily Go media, protocols, and infrastructure.",
      "filter.all": "All",
      "filter.media": "Media",
      "filter.infra": "Infra & DB",
      "filter.tools": "Protocols & Tools",
      "stack.title": "Stack",
      "stack.lang": "Languages",
      "stack.data": "Data & Middleware",
      "stack.infra": "Infra & Media",
    },
  };

  const REPOS = [
    {
      name: "mjpeg-go",
      cat: "media",
      lang: "Go",
      stars: 3,
      url: "https://github.com/iwanlebron/mjpeg-go",
      desc: {
        "zh-CN": "Motion JPEG 编解码器实现。",
        en: "Motion JPEG encoder and decoder written in Go.",
      },
    },
    {
      name: "ffmpeg-go",
      cat: "media",
      lang: "Go",
      stars: 2,
      url: "https://github.com/iwanlebron/ffmpeg-go",
      desc: {
        "zh-CN": "FFmpeg 的 Go 语言绑定库。",
        en: "Golang bindings for FFmpeg.",
      },
    },
    {
      name: "mp4-go",
      cat: "media",
      lang: "Go",
      stars: 0,
      url: "https://github.com/iwanlebron/mp4-go",
      desc: {
        "zh-CN": "MP4 文件解析与处理工具库。",
        en: "MP4 file parsing and manipulation in Go.",
      },
    },
    {
      name: "dcron",
      cat: "infra",
      lang: "Go",
      stars: 0,
      url: "https://github.com/iwanlebron/dcron",
      desc: {
        "zh-CN": "Go 分布式定时任务调度框架。",
        en: "Distributed cron scheduler written in Go.",
      },
    },
    {
      name: "pq",
      cat: "infra",
      lang: "Go",
      stars: 1,
      url: "https://github.com/iwanlebron/pq",
      desc: {
        "zh-CN": "纯 Go 实现的 database/sql 驱动（HighGo）。",
        en: "Pure Go HighGo driver for Go's database/sql package.",
      },
    },
    {
      name: "ledisdb",
      cat: "infra",
      lang: "Go",
      stars: 0,
      url: "https://github.com/iwanlebron/ledisdb",
      desc: {
        "zh-CN": "高性能 Go 嵌入式 KV 数据库相关实现。",
        en: "High-performance Go embedded NoSQL database.",
      },
    },
    {
      name: "modbus",
      cat: "tools",
      lang: "Go",
      stars: 0,
      url: "https://github.com/iwanlebron/modbus",
      desc: {
        "zh-CN": "Modbus 工业通信协议 Go 实现。",
        en: "Modbus protocol implementation in Go.",
      },
    },
    {
      name: "watcher",
      cat: "tools",
      lang: "Go",
      stars: 1,
      url: "https://github.com/iwanlebron/watcher",
      desc: {
        "zh-CN": "无需文件系统事件的 Go 目录/文件变更监听库。",
        en: "Go package for watching file/directory changes without OS fs events.",
      },
    },
    {
      name: "gmsm",
      cat: "tools",
      lang: "Go",
      stars: 0,
      url: "https://github.com/iwanlebron/gmsm",
      desc: {
        "zh-CN": "SM2 / SM3 / SM4 国密算法 Go 库。",
        en: "Chinese cryptographic standards (SM2/SM3/SM4) in Go.",
      },
    },
  ];

  const STORAGE_KEY = "mmp-lang";
  let currentLang = detectLang();
  let currentFilter = "all";

  function detectLang() {
    const param = new URLSearchParams(window.location.search).get("lang");
    if (param === "en" || param === "zh-CN") return param;
    if (param === "zh") return "zh-CN";
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "zh-CN") return saved;
    return navigator.language && navigator.language.toLowerCase().startsWith("zh")
      ? "zh-CN"
      : "en";
  }

  function renderRepos() {
    const grid = document.getElementById("repoGrid");
    if (!grid) return;
    const list =
      currentFilter === "all" ? REPOS : REPOS.filter((r) => r.cat === currentFilter);
    grid.innerHTML = list
      .map(
        (repo) => `
      <a class="repo-card" href="${repo.url}" target="_blank" rel="noopener noreferrer">
        <div class="repo-head">
          <span class="repo-name mono">${repo.name}</span>
          <span class="repo-arrow">↗</span>
        </div>
        <p class="repo-desc">${repo.desc[currentLang]}</p>
        <div class="repo-meta mono">
          <span><i class="lang-dot ${repo.lang === "Go" ? "dot-go" : "dot-ts"}"></i>${repo.lang}</span>
          ${repo.stars > 0 ? `<span>★ ${repo.stars}</span>` : ""}
          ${repo.homepage ? `<span class="repo-live">${currentLang === "en" ? "Live Demo" : "在线预览"}</span>` : ""}
        </div>
      </a>`
      )
      .join("");
  }

  function applyLang(lang) {
    currentLang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;

    const dict = I18N[lang];
    document.title = dict.title;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });

    const preview = document.getElementById("mmpPreviewImg");
    if (preview) {
      preview.src = `./assets/screenshots/${lang}/hardware.png`;
      preview.alt =
        lang === "en" ? "MyMacPulse hardware overview screen" : "MyMacPulse 硬件概览界面";
    }

    renderRepos();
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      if (lang === "zh-CN" || lang === "en") applyLang(lang);
    });
  });

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.getAttribute("data-filter") || "all";
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      renderRepos();
    });
  });

  // Update MyMacPulse version badge & direct DMG link
  fetch("https://api.github.com/repos/iwanlebron/my-mac-pulse/releases/latest")
    .then((r) => (r.ok ? r.json() : null))
    .then((release) => {
      if (!release || !release.tag_name) return;
      const badge = document.getElementById("mmpVersion");
      if (badge) badge.textContent = release.tag_name;
      const dmg = Array.isArray(release.assets)
        ? release.assets.find((a) => typeof a.name === "string" && a.name.endsWith(".dmg"))
        : null;
      const link = document.getElementById("mmpDownload");
      if (link && dmg && dmg.browser_download_url) link.href = dmg.browser_download_url;
    })
    .catch(() => {});

  applyLang(currentLang);
})();
