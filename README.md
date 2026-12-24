# MyMacPulse Website

Official landing page for [MyMacPulse](https://github.com/iwanlebron/my-mac-pulse), hosted on GitHub Pages at <https://iwanlebron.github.io/>.

[MyMacPulse](https://github.com/iwanlebron/my-mac-pulse) 官方介绍网站，部署于 GitHub Pages（`main` 分支 `/docs` 目录）。

## Features / 特点

- Pure static HTML / CSS / JavaScript with zero build step and zero third-party dependencies.
- Full bilingual support (`zh-CN` / `en`) with automatic browser detection, `?lang=` query param support, and synchronized screenshots.
- Automatic Light & Dark mode styled after macOS Aqua.
- Automatically resolves the latest Universal 2 DMG release from GitHub API with graceful fallback to `/releases/latest`.

## Local Preview / 本地预览

```bash
python3 -m http.server 8080 --directory docs
```

Open <http://localhost:8080>.
