(() => {
  const I18N = {
    "zh-CN": {
      title: "MyMacPulse — macOS 菜单栏监控与开发工具管理",
      description:
        "MyMacPulse — 适用于 Apple Silicon 和 Intel Mac 的开源菜单栏监控、磁盘分析与开发工具管理应用。",
      "nav.home": "← 主页",
      "nav.features": "功能特性",
      "nav.screenshots": "界面预览",
      "nav.install": "安装与构建",
      "nav.notes": "安全与说明",
      "nav.download": "下载",
      "hero.badge": "macOS · Universal 2 · MIT 开源",
      "hero.title": "轻量原生感<br />Mac 监控与开发工具箱",
      "hero.subtitle":
        "把实时网速、CPU、内存、GPU 和温度放进顶部菜单栏；打开主窗口即可查看硬件曲线、监控进程、分析磁盘空间、测试网速，管理 Homebrew、Docker 与 AI 配额用量，并在连接 iPhone 时自动显示电池健康与存储详情。",
      "hero.download": "下载 Universal DMG",
      "hero.github": "查看 GitHub 源码",
      "hero.meta": "支持 Apple Silicon & Intel Mac · Tauri 2 + Rust + React 19 · 自动中英文切换",
      "hl.stack": "低开销桌面架构",
      "hl.arch": "兼容 arm64 / x86_64",
      "hl.powerVal": "按需采样",
      "hl.power": "仅图标隐藏窗口时暂停采集",
      "hl.lang": "跟随系统并支持随时切换",
      "features.eyebrow": "核心功能",
      "features.title": "开发者常用能力，一窗直达",
      "features.desc":
        "无需在多个监控与命令行工具之间反复切换，所有核心指标与操作都保留清晰的透明边界。",
      "f.hw.title": "硬件概览与磁盘测速",
      "f.hw.desc":
        "查看 CPU 各核心负载、GPU 占用、内存压力、磁盘空间与实时 I/O，以及机型支持的温度、风扇、电池健康和功耗；内置顺序读写磁盘测速。",
      "f.proc.title": "进程监控",
      "f.proc.desc":
        "支持「按应用聚合」与「按进程」双视图，按 CPU、内存、磁盘 I/O 或网络排序，筛选搜索并对非受保护进程执行 SIGTERM / SIGKILL。",
      "f.disk.title": "磁盘分析",
      "f.new": "v1.0.20 新功能",
      "f.iphone.title": "iPhone 连接监控",
      "f.iphone.desc":
        "未连接时自动隐藏侧边栏入口；通过 USB 接入 Mac 后立即显示设备信息，配合可选的 libimobiledevice（支持应用内通过 Homebrew 一键安装）可读取电池健康度、循环次数、温度、电压、实时电量与存储空间分布。",
      "f.iphone.t1": "插线自动显示",
      "f.iphone.t2": "电池健康与循环",
      "f.iphone.t3": "存储空间分布",
      "f.disk.desc":
        "Rust 并发扫描与多根目录缓存复用，支持横向占比条、面包屑钻取、开发者目录标签（node_modules / target / DerivedData）与安全移入废纸篓。",
      "f.net.title": "网络监控与测速",
      "f.net.desc":
        "展示当前网卡的实时上下行流量曲线，并调用 macOS 内置 networkQuality 测量带宽、空闲延迟与响应能力（RPM），保留最近 5 次结果。",
      "f.brew.title": "Homebrew 管理",
      "f.brew.desc":
        "搜索和安装 Formula / Cask，查看和升级过期软件，锁定版本、清理缓存、启停后台服务并实时查看命令输出。",
      "f.docker.title": "Docker 与 AI 用量",
      "f.docker.desc":
        "启停 OrbStack / Docker Desktop、容器与 Compose 项目，管理日志、终端、镜像与数据卷；同时查看 Codex 与 Antigravity 的实时配额及 Token 用量排行。",
      "shots.eyebrow": "界面预览",
      "shots.title": "贴近 macOS 原生质感",
      "shots.desc":
        "自动适配亮色与暗色外观；切换右上角语言按钮，截图会同步切换对应语言版本。点击图片可放大查看。",
      "shot.hardware": "硬件概览",
      "shot.menubar": "菜单栏面板",
      "shot.network": "网络测速",
      "shot.homebrew": "Homebrew",
      "shot.cap.hardware": "CPU 各核心负载、GPU 占用、内存压力与磁盘实时 I/O 曲线一览。",
      "shot.cap.menu-bar": "点击顶部菜单栏图标，轻量面板展示实时读数、服务状态与 AI 配额。",
      "shot.cap.network": "实时上下行流量监控与 Apple networkQuality 带宽及响应能力测试。",
      "shot.cap.homebrew": "已安装 Formula / Cask 列表、更新状态筛选、服务控制与一键升级。",
      "install.eyebrow": "安装与构建",
      "install.title": "开箱即用，也可从源码编译",
      "install.dmg.title": "方式一：下载 Universal 2 安装包",
      "install.dmg.desc":
        "从 GitHub Releases 下载同一个 DMG，即可在 Apple Silicon 与 Intel Mac 上运行。已安装 v1.0.5 及以上版本可直接在应用「设置 → 检查更新」内升级。",
      "install.dmg.btn": "前往 Releases 下载",
      "install.dmg.tip":
        "提示：当前版本采用本地临时签名（ad hoc），未经 Apple 公证。首次打开若被 macOS 阻止，请在「系统设置 → 隐私与安全性」中允许，或使用 SHA256SUMS.txt 核对完整性。",
      "install.src.title": "方式二：从源码运行",
      "install.src.desc": "需要准备好 Xcode Command Line Tools、Rust 稳定版（含 Cargo）和 Bun。",
      "install.copy": "复制命令",
      "install.copied": "已复制",
      "notes.eyebrow": "安全与说明",
      "notes.title": "本地优先，操作克制透明",
      "n1.title": "测速按需触发",
      "n1.desc":
        "网络测速仅在点击按钮时产生流量；磁盘测速在系统临时目录写入并读取（上限 1 GB），结束后自动删除。",
      "n2.title": "磁盘分析安全边界",
      "n2.desc":
        "不跟随符号链接、不跨磁盘挂载点，受保护系统路径与主目录根路径禁止删除；清理动作仅移入废纸篓，可随时恢复。",
      "n3.title": "AI 数据纯本地读取",
      "n3.desc":
        "通过本机已登录的 codex 和 agy 查询实时配额，历史 Token 统计以只读方式读取本地会话日志。",
      "footer.license": "MIT License · 开源免费",
    },
    en: {
      title: "MyMacPulse — macOS Menu Bar Monitor & Developer Toolkit",
      description:
        "MyMacPulse — Open-source menu bar hardware monitor, disk analyzer, and developer toolkit for Apple Silicon and Intel Macs.",
      "nav.home": "← Home",
      "nav.features": "Features",
      "nav.screenshots": "Screenshots",
      "nav.install": "Install",
      "nav.notes": "Safety",
      "nav.download": "Download",
      "hero.badge": "macOS · Universal 2 · MIT Open Source",
      "hero.title": "Native-Feel<br />Mac Monitor &amp; Dev Toolkit",
      "hero.subtitle":
        "Keep live network speed, CPU, memory, GPU, and temperature in your menu bar. Open the main window for hardware charts, process monitoring, disk analysis, speed tests, Homebrew, Docker, AI quotas, and an auto-showing iPhone monitor.",
      "hero.download": "Download Universal DMG",
      "hero.github": "View on GitHub",
      "hero.meta": "Apple Silicon & Intel Mac · Tauri 2 + Rust + React 19 · English & Chinese",
      "hl.stack": "Low-overhead desktop stack",
      "hl.arch": "arm64 & x86_64 Universal binary",
      "hl.powerVal": "Adaptive Polling",
      "hl.power": "Pauses sampling when hidden & icon-only",
      "hl.lang": "Follows system or switch anytime",
      "features.eyebrow": "Features",
      "features.title": "Everyday developer tools in one window",
      "features.desc":
        "Stop juggling separate monitors and terminal tabs. Every metric and action stays transparent and safe.",
      "f.hw.title": "Hardware & Disk Benchmark",
      "f.hw.desc":
        "Inspect per-core CPU load, GPU utilization, memory pressure, disk I/O, plus supported temperatures, fan RPM, battery health, wattage, and sequential disk speed tests.",
      "f.proc.title": "Process Monitor",
      "f.proc.desc":
        "Switch between grouped-by-app and flat process views, sort by CPU, memory, disk I/O, or network, search, and send SIGTERM / SIGKILL to unprotected items.",
      "f.disk.title": "Disk Analyzer",
      "f.new": "New in v1.0.20",
      "f.iphone.title": "iPhone USB Monitor",
      "f.iphone.desc":
        "Stays hidden when unplugged and appears automatically when connected via USB. Pair with optional libimobiledevice (one-click Homebrew install in app) to inspect battery health, cycle count, temperature, voltage, live charge, and storage breakdown.",
      "f.iphone.t1": "Auto-show on USB",
      "f.iphone.t2": "Battery health & cycles",
      "f.iphone.t3": "Storage breakdown",
      "f.disk.desc":
        "Parallel Rust scanner with multi-root cache reuse, stacked proportion bars, breadcrumb drill-down, developer folder tags (node_modules / target / DerivedData), and safe move-to-Trash.",
      "f.net.title": "Network & Speed Test",
      "f.net.desc":
        "Live upload/download traffic charts with built-in macOS networkQuality testing for bandwidth, idle latency, and responsiveness (RPM), keeping your last 5 runs.",
      "f.brew.title": "Homebrew Manager",
      "f.brew.desc":
        "Search and install formulae or casks, upgrade outdated packages, pin versions, clean caches, toggle background services, and stream live command output.",
      "f.docker.title": "Docker & AI Usage",
      "f.docker.desc":
        "Control OrbStack / Docker Desktop, containers, Compose projects, logs, shells, images, and volumes—plus live Codex and Antigravity quotas and local token analytics.",
      "shots.eyebrow": "Screenshots",
      "shots.title": "Crafted to feel at home on macOS",
      "shots.desc":
        "Adapts automatically to Light and Dark Mode. Switching the language updates screenshots too. Click any image to zoom.",
      "shot.hardware": "Hardware",
      "shot.menubar": "Menu Bar",
      "shot.network": "Network",
      "shot.homebrew": "Homebrew",
      "shot.cap.hardware": "Per-core CPU load, GPU utilization, memory pressure, and live disk I/O charts.",
      "shot.cap.menu-bar": "Click the menu bar icon for live readouts, service toggles, and AI quotas.",
      "shot.cap.network": "Live interface throughput charts with Apple networkQuality speed tests.",
      "shot.cap.homebrew": "Installed formulae and casks, update filtering, services, and one-click upgrades.",
      "install.eyebrow": "Install",
      "install.title": "Ready to download or build from source",
      "install.dmg.title": "Option 1: Universal 2 DMG",
      "install.dmg.desc":
        "Download a single DMG from GitHub Releases for both Apple Silicon and Intel Macs. Users on v1.0.5+ can update directly inside Settings → Check for Updates.",
      "install.dmg.btn": "Open Releases",
      "install.dmg.tip":
        "Note: Builds are currently ad-hoc signed without Apple notarization. If macOS blocks first launch, allow it in System Settings → Privacy & Security and verify with SHA256SUMS.txt.",
      "install.src.title": "Option 2: Run from Source",
      "install.src.desc": "Requires Xcode Command Line Tools, stable Rust (Cargo), and Bun.",
      "install.copy": "Copy",
      "install.copied": "Copied",
      "notes.eyebrow": "Safety",
      "notes.title": "Local-first and transparent by design",
      "n1.title": "On-demand benchmarks",
      "n1.desc":
        "Network speed tests only run when you click Start. Disk benchmarks write and read a temporary file (up to 1 GB) and remove it automatically.",
      "n2.title": "Safe disk analysis",
      "n2.desc":
        "Skips symlinks and other filesystem mounts, protects system and home root folders, and only moves selected items to Finder Trash.",
      "n3.title": "Read-only local AI stats",
      "n3.desc":
        "Queries live quotas through your signed-in codex and agy CLIs and reads local session logs in read-only mode.",
      "footer.license": "MIT License · Open Source",
    },
  };

  const SHOT_ALT = {
    "zh-CN": {
      hardware: "MyMacPulse 硬件概览界面",
      "menu-bar": "MyMacPulse 顶部菜单栏面板",
      network: "MyMacPulse 网络监控与测速界面",
      homebrew: "MyMacPulse Homebrew 管理界面",
    },
    en: {
      hardware: "MyMacPulse hardware overview screen",
      "menu-bar": "MyMacPulse menu bar popover",
      network: "MyMacPulse network monitor and speed test screen",
      homebrew: "MyMacPulse Homebrew manager screen",
    },
  };

  const STORAGE_KEY = "mmp-lang";
  let currentLang = detectLang();
  let currentShot = "hardware";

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

  function shotPath(lang, shot) {
    return `../assets/screenshots/${lang}/${shot}.png`;
  }

  function applyLang(lang) {
    currentLang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;

    const dict = I18N[lang];
    document.title = dict.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", dict.description);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });

    const heroHw = document.getElementById("heroHardwareImg");
    const heroPop = document.getElementById("heroPopoverImg");
    if (heroHw) {
      heroHw.src = shotPath(lang, "hardware");
      heroHw.alt = SHOT_ALT[lang].hardware;
    }
    if (heroPop) {
      heroPop.src = shotPath(lang, "menu-bar");
      heroPop.alt = SHOT_ALT[lang]["menu-bar"];
    }

    updateShot(currentShot);
  }

  function updateShot(shot) {
    currentShot = shot;
    const img = document.getElementById("activeShotImg");
    const cap = document.getElementById("shotCaption");
    const trigger = document.getElementById("shotTrigger");
    if (trigger) {
      trigger.classList.toggle("shot-frame-portrait", shot === "menu-bar");
    }
    if (img) {
      img.src = shotPath(currentLang, shot);
      img.alt = SHOT_ALT[currentLang][shot] || "MyMacPulse screenshot";
    }
    if (cap) {
      cap.setAttribute("data-i18n", `shot.cap.${shot}`);
      cap.textContent = I18N[currentLang][`shot.cap.${shot}`] || "";
    }
    document.querySelectorAll(".tab").forEach((tab) => {
      const active = tab.getAttribute("data-shot") === shot;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
  }

  function openLightbox(shot) {
    const box = document.getElementById("lightbox");
    const img = document.getElementById("lightboxImg");
    if (!box || !img) return;
    img.src = shotPath(currentLang, shot);
    img.alt = SHOT_ALT[currentLang][shot] || "MyMacPulse screenshot";
    box.hidden = false;
  }

  function closeLightbox() {
    const box = document.getElementById("lightbox");
    if (box) box.hidden = true;
  }

  // Bind language buttons
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      if (lang === "zh-CN" || lang === "en") applyLang(lang);
    });
  });

  // Bind screenshot tabs
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const shot = tab.getAttribute("data-shot");
      if (shot) updateShot(shot);
    });
  });

  // Bind zoom triggers
  document.querySelectorAll("[data-preview]").forEach((el) => {
    el.addEventListener("click", () => {
      const shot = el.getAttribute("data-preview");
      if (shot) openLightbox(shot);
    });
  });
  const shotTrigger = document.getElementById("shotTrigger");
  if (shotTrigger) {
    shotTrigger.addEventListener("click", () => openLightbox(currentShot));
  }

  const lightbox = document.getElementById("lightbox");
  const lightboxClose = document.getElementById("lightboxClose");
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (ev) => {
      if (ev.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") closeLightbox();
  });

  // Copy install command
  const copyBtn = document.getElementById("copyCmdBtn");
  const cmdEl = document.getElementById("installCmd");
  if (copyBtn && cmdEl) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(cmdEl.textContent || "");
        copyBtn.textContent = I18N[currentLang]["install.copied"];
        window.setTimeout(() => {
          copyBtn.textContent = I18N[currentLang]["install.copy"];
        }, 1600);
      } catch {
        // Ignore clipboard errors in restricted contexts
      }
    });
  }

  // Silently fetch latest release tag and DMG link from GitHub API
  fetch("https://api.github.com/repos/iwanlebron/my-mac-pulse/releases/latest")
    .then((r) => (r.ok ? r.json() : null))
    .then((release) => {
      if (!release || !release.tag_name) return;
      const badge = document.getElementById("versionBadge");
      if (badge) badge.textContent = release.tag_name;
      const dmg = Array.isArray(release.assets)
        ? release.assets.find((a) => typeof a.name === "string" && a.name.endsWith(".dmg"))
        : null;
      const url = dmg && dmg.browser_download_url ? dmg.browser_download_url : release.html_url;
      if (url) {
        const heroBtn = document.getElementById("heroDownloadBtn");
        const navBtn = document.getElementById("navDownloadBtn");
        if (heroBtn) heroBtn.href = url;
        if (navBtn) navBtn.href = url;
      }
    })
    .catch(() => {});

  applyLang(currentLang);
})();
