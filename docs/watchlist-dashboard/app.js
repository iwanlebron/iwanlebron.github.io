(() => {
  const I18N = {
    "zh-CN": {
      title: "Watchlist Dashboard — 投资研究看板 PWA",
      "nav.modules": "核心模块",
      "nav.arch": "技术架构",
      "nav.privacy": "安全与隐私",
      "nav.home": "← 主页",
      "nav.demo": "在线预览",
      "hero.badge": "PWA · TypeScript · Vercel · 开源",
      "hero.title": "统一、克制的<br />投资研究看板 PWA",
      "hero.subtitle":
        "聚合美股与加密市场情绪、纽约联储利率与加降息周期、A股/港股/美股/加密四大市场成交额历史、12 项宏观指标速查，以及 CRCL、GOOGL 与 0700.HK 深度研究看板。",
      "hero.demo": "打开在线预览 ↗",
      "hero.github": "查看 GitHub 源码",
      "hero.meta": "移动端优先 PWA · 自动暗/亮色主题 · SWR 本地缓存 · Vercel 无服务器托管",
      "m.sentiment": "市场情绪",
      "m.fed": "联储利率周期",
      "m.turnover": "四大市场成交额",
      "m.stocks": "重点研究标的",
      "mock.note": "* 上图为公开模块结构示意图，不包含任何个人持仓或私有资产数据。",
      "modules.eyebrow": "核心模块",
      "modules.title": "从宏观周期到个股研究",
      "modules.desc": "所有公开看板与接口免登录直达，自动刷新并搭配 SWR 缓存避免白屏。",
      "c1.title": "总览与宏观锚点",
      "c1.desc":
        "同步 CNN 美股恐慌贪婪指数与 Alternative.me 加密情绪指数，汇总 10Y 美债、VIX、DXY、BTC、标普 500、纳指 100、HYG 与 3M T-Bill 等 8 大锚点。",
      "c2.title": "美联储利率与周期看板",
      "c2.desc":
        "实时拉取纽约联储 FOMC 目标区间、EFFR 与 SOFR，自动识别加降息周期，展示 2022 年至今历次决议阶梯图及市场隐含预期利率。",
      "c3.title": "四大市场成交额历史",
      "c3.desc":
        "覆盖 A 股、港股、美股与加密市场日成交额，支持 7D / 30D / 90D / 1Y / 全部区间切换、均值参考线、分位排名与每日定时自动归档。",
      "c4.title": "12 项宏观指标速查",
      "c4.desc":
        "以 4×3 网格自动高亮当前市场所处区间与参考含义，涵盖情绪指数、利率利差、均线位置、52 周回撤与恒生指数等关键指标。",
      "c5.title": "重点标的深度看板",
      "c5.desc":
        "内置 Circle (CRCL)、Google (GOOGL) 与腾讯 (0700.HK) 独立研究视图，聚焦核心财务、估值敏感性模型、业绩倒计时与跟踪要点。",
      "c6.title": "类原生移动端 PWA",
      "c6.desc":
        "支持 Safari「添加到主屏幕」全屏运行、毛玻璃底部导航与安全区适配，并跟随系统自动切换暗/亮色主题。",
      "arch.eyebrow": "技术架构",
      "arch.title": "零运维云端部署",
      "a1.title": "Serverless API",
      "a1.desc":
        "基于 Vercel Serverless Functions 提供公开行情、情绪、利率与成交额聚合接口，内建内存缓存与多数据源回退链路。",
      "a2.title": "Scheduled Sync",
      "a2.desc":
        "通过 Vercel Schedules 触发私有定时任务，每日自动归档四大市场历史成交额数据，无需自建常驻服务器。",
      "a3.title": "Tiered Storage",
      "a3.desc":
        "支持 Upstash Redis / Vercel KV、Vercel Blob 与本地文件三级自动回退存储，兼顾自部署与云端托管。",
      "privacy.eyebrow": "安全与隐私",
      "privacy.title": "公开研究与私有功能严格隔离",
      "privacy.desc":
        "本项目的所有公开研究看板（市场情绪、美联储周期、成交额历史、宏观指标与个股分析）均无需登录即可浏览。涉及个人偏好的私有模块默认处于关闭保护状态（Fail-Closed），未配置环境变量时不会暴露任何数据；本介绍页亦仅展示开源仓库中可公开的功能与架构信息。",
      "privacy.disclaimer":
        "免责声明：项目所有数据与指标仅用于公开市场观察与技术研究，不构成任何投资、财务或交易建议。",
    },
    en: {
      title: "Watchlist Dashboard — Investment Research PWA",
      "nav.modules": "Modules",
      "nav.arch": "Architecture",
      "nav.privacy": "Privacy",
      "nav.home": "← Home",
      "nav.demo": "Live Demo",
      "hero.badge": "PWA · TypeScript · Vercel · Open Source",
      "hero.title": "Focused, Mobile-First<br />Research Dashboard PWA",
      "hero.subtitle":
        "Combines US & Crypto market sentiment, NY Fed policy cycles, CN/HK/US/Crypto turnover history, a 12-indicator macro guide, and deep-dive boards for CRCL, GOOGL, and 0700.HK.",
      "hero.demo": "Open Live Demo ↗",
      "hero.github": "View on GitHub",
      "hero.meta": "Mobile-first PWA · Auto Light/Dark · Local SWR cache · Serverless on Vercel",
      "m.sentiment": "Sentiment",
      "m.fed": "Fed Rate Cycle",
      "m.turnover": "Market Turnover",
      "m.stocks": "Core Watchlist",
      "mock.note": "* Conceptual illustration of public modules only. No personal holdings or private data are displayed.",
      "modules.eyebrow": "Modules",
      "modules.title": "From macro cycles to stock deep dives",
      "modules.desc": "All public boards and APIs work without login, with auto-refresh and SWR caching.",
      "c1.title": "Overview & Macro Strip",
      "c1.desc":
        "Syncs CNN Fear & Greed and Alternative.me Crypto indices alongside 8 macro anchors: 10Y Treasury, VIX, DXY, BTC, S&P 500, Nasdaq 100, HYG, and 3M T-Bill.",
      "c2.title": "Federal Reserve Rate Cycle",
      "c2.desc":
        "Live NY Fed FOMC target range, EFFR, and SOFR with automated hiking/cutting cycle tracking, a 2022–present step chart, and market-implied forward rates.",
      "c3.title": "4-Market Turnover History",
      "c3.desc":
        "Daily turnover across China A-Shares, Hong Kong, US Equities, and Crypto with range filters, average lines, percentile ranks, and scheduled daily archiving.",
      "c4.title": "12-Indicator Macro Guide",
      "c4.desc":
        "A 4×3 reference grid that highlights the current market regime across sentiment, spreads, moving averages, 52-week drawdowns, and the Hang Seng Index.",
      "c5.title": "Deep-Dive Stock Boards",
      "c5.desc":
        "Dedicated research views for Circle (CRCL), Google (GOOGL), and Tencent (0700.HK) covering core KPIs, valuation sensitivity, and earnings tracking.",
      "c6.title": "Native-Like Mobile PWA",
      "c6.desc":
        "Add to Home Screen on iOS with frosted-glass navigation, safe-area insets, and automatic Light / Dark theme switching.",
      "arch.eyebrow": "Architecture",
      "arch.title": "Zero-ops cloud hosting",
      "a1.title": "Serverless API",
      "a1.desc":
        "Vercel Serverless Functions serve aggregated quotes, sentiment, Fed rates, and turnover with in-memory caching and fallback data sources.",
      "a2.title": "Scheduled Sync",
      "a2.desc":
        "Private Vercel Schedules jobs archive daily market turnover history automatically without an always-on server.",
      "a3.title": "Tiered Storage",
      "a3.desc":
        "Three-tier automatic fallback storage supporting Upstash Redis / Vercel KV, Vercel Blob, and local files for self-hosting.",
      "privacy.eyebrow": "Privacy & Safety",
      "privacy.title": "Public research separated from private state",
      "privacy.desc":
        "All public research dashboards (sentiment, Fed cycle, turnover history, macro guide, and stock views) are accessible without login. Personal preference features are fail-closed by default when unconfigured, and this page only describes publicly open-sourced capabilities.",
      "privacy.disclaimer":
        "Disclaimer: All market data and indicators are for public observation and research only, not investment or financial advice.",
    },
  };

  const STORAGE_KEY = "mmp-lang";
  let currentLang = detectLang();

  function detectLang() {
    const param = new URLSearchParams(window.location.search).get("lang");
    if (param === "en" || param === "zh-CN") return param;
    if (param === "zh") return "zh-CN";
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "zh-CN") return saved;
    return navigator.language && navigator.language.toLowerCase().startsWith("zh") ? "zh-CN" : "en";
  }

  function applyLang(lang) {
    currentLang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
    const dict = I18N[lang];
    document.title = dict.title;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key]) el.innerHTML = dict[key];
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      if (lang === "zh-CN" || lang === "en") applyLang(lang);
    });
  });

  applyLang(currentLang);
})();
