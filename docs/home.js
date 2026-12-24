(() => {
  const I18N = {
    "zh-CN": {
      title: "Iwan Lebron (@iwanlebron) — Gopher & Builder",
      "nav.products": "产品",
      "nav.focus": "方向",
      "nav.projects": "开源项目",
      "nav.timeline": "足迹",
      "nav.stack": "技术栈",
      "stat.repos": "公开仓库",
      "stat.products": "开源产品",
      "stat.followers": "GitHub Followers",
      "stat.stack": "主力语言",
      "focus.title": "关注方向",
      "focus.sub": "长期投入的三个技术与产品主线。",
      "fc1.title": "音视频与底层系统",
      "fc1.desc": "使用 Go 与 Linux 编写编解码绑定、文件监听、工业协议（Modbus）及分布式调度等基础设施库。",
      "fc2.title": "原生感桌面工具",
      "fc2.desc": "以 Tauri 2 + Rust + React 构建低开销 macOS 工具，关注硬件采集、磁盘分析与开发效率体验。",
      "fc3.title": "数据看板与 PWA",
      "fc3.desc": "利用 TypeScript 与 Serverless 架构打造轻量、自动归档、移动端友好的公开研究看板。",
      "timeline.title": "开源足迹",
      "timeline.sub": "按 GitHub 仓库最近活跃时间整理。",
      "tl1.title": "MyMacPulse & Watchlist Dashboard",
      "tl1.desc": "发布 macOS 菜单栏工具与投资研究看板 PWA，搭建个人主页与双产品官网。",
      "tl2.title": "dcron · modbus",
      "tl2.desc": "持续维护 Go 分布式定时任务调度与 Modbus 工业通信协议实现。",
      "tl3.title": "ffmpeg-go",
      "tl3.desc": "迭代 FFmpeg 的 Go 语言绑定库，完善音视频处理调用能力。",
      "tl4.title": "mjpeg-go · pq · watcher · mp4-go · gmsm",
      "tl4.desc": "积累音视频编解码、数据库驱动、文件监听与国密算法等 Go 基础库。",
      "contact.title": "联系与交流",
      "contact.sub": "欢迎交流 Go、音视频、Rust/Tauri 桌面工具或开源合作。",
      "contact.copy": "复制邮箱",
      "contact.copied": "已复制 Gmail",
      "hero.intro":
        "一名专注后端、音视频与系统工具的 Gopher。平时写 Go、折腾 Linux 与 FFmpeg，也用 Tauri + Rust 做顺手的 macOS 小工具。",
      "hero.ctaProducts": "查看我的产品",
      "products.title": "产品",
      "products.sub": "为日常开发与系统运维打造的小而美的开源产品。",
      "mmp.tagline": "macOS 菜单栏监控、磁盘分析与开发工具箱",
      "mmp.desc":
        "适用于 Apple Silicon 和 Intel Mac：顶部菜单栏实时展示网速、CPU、内存、GPU 和温度；主窗口内置硬件曲线、进程监控、并发磁盘分析、网络测速，以及 Homebrew、Docker、AI 用量面板与 iPhone 连接监控（插线自动显示电池健康、循环次数、温度与存储详情）。",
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
      "nav.focus": "Focus",
      "nav.projects": "Open Source",
      "nav.timeline": "Timeline",
      "nav.stack": "Stack",
      "stat.repos": "Public Repos",
      "stat.products": "Products",
      "stat.followers": "GitHub Followers",
      "stat.stack": "Core Stack",
      "focus.title": "Focus Areas",
      "focus.sub": "Three engineering tracks I keep building around.",
      "fc1.title": "Media & Systems",
      "fc1.desc": "Building Go and Linux libraries for FFmpeg bindings, file watching, industrial protocols (Modbus), and distributed scheduling.",
      "fc2.title": "Native-Feel Desktop Tools",
      "fc2.desc": "Shipping lightweight macOS apps with Tauri 2, Rust, and React—focused on telemetry, disk analysis, and developer workflows.",
      "fc3.title": "Data Dashboards & PWA",
      "fc3.desc": "Designing mobile-first TypeScript & Serverless research dashboards with automated archiving and clean UX.",
      "timeline.title": "Timeline",
      "timeline.sub": "Selected open-source activity from GitHub.",
      "tl1.title": "MyMacPulse & Watchlist Dashboard",
      "tl1.desc": "Launched the macOS menu bar toolkit and investment research PWA with dedicated product sites.",
      "tl2.title": "dcron · modbus",
      "tl2.desc": "Continued maintenance on distributed cron scheduling and Modbus protocol in Go.",
      "tl3.title": "ffmpeg-go",
      "tl3.desc": "Iterated on Go bindings for FFmpeg media pipelines.",
      "tl4.title": "mjpeg-go · pq · watcher · mp4-go · gmsm",
      "tl4.desc": "Built foundational Go libraries for codecs, database drivers, file watching, and cryptography.",
      "contact.title": "Get in Touch",
      "contact.sub": "Open to chatting about Go, media engineering, Tauri/Rust tools, or open source.",
      "contact.copy": "Copy Email",
      "contact.copied": "Email Copied",
      "hero.intro":
        "Gopher focused on backend systems, media pipelines, and developer tooling. Mostly writing Go with Linux and FFmpeg—and building native-feeling macOS tools with Tauri and Rust.",
      "hero.ctaProducts": "View Products",
      "products.title": "Products",
      "products.sub": "Small, focused open-source tools built for daily engineering work.",
      "mmp.tagline": "macOS menu bar monitor, disk analyzer & dev toolkit",
      "mmp.desc":
        "For Apple Silicon and Intel Macs: live menu bar network, CPU, memory, GPU, and temperature readouts. Open the main window for hardware charts, process monitoring, parallel disk analysis, speed tests, Homebrew, Docker, AI quota tracking, and an auto-showing iPhone monitor (battery health, cycle count, temperature, and storage).",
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

  // Silently refresh GitHub public profile stats
  fetch("https://api.github.com/users/iwanlebron")
    .then((r) => (r.ok ? r.json() : null))
    .then((user) => {
      if (!user) return;
      const reposEl = document.getElementById("statRepos");
      const followersEl = document.getElementById("statFollowers");
      if (reposEl && typeof user.public_repos === "number") {
        reposEl.textContent = String(user.public_repos);
      }
      if (followersEl && typeof user.followers === "number") {
        followersEl.textContent = String(user.followers);
      }
    })
    .catch(() => {});

  // Copy email button
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("iwanlebron@gmail.com");
        copyEmailBtn.textContent = I18N[currentLang]["contact.copied"];
        window.setTimeout(() => {
          copyEmailBtn.textContent = I18N[currentLang]["contact.copy"];
        }, 1800);
      } catch {
        window.location.href = "mailto:iwanlebron@gmail.com";
      }
    });
  }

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
