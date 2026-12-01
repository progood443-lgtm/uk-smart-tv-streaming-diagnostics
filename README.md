# UK Smart TV & Firestick 50 FPS Streaming Diagnostics (2026)

Open reference checklist and zero-dependency DNS latency script (`dns-check.mjs`) for diagnosing weekend buffering, UK ISP security filter throttling, and hardware Ethernet bottlenecks on UK Smart TVs and Fire TV devices.

## Quick Hardware Checklist

| Hardware Platform | Known Bottleneck | Verified Fix |
|---|---|---|
| **Samsung Smart TV (Tizen 2016+)** | Wired RJ45 LAN ports capped at 100 Mbps | Switch to 5 GHz Wi-Fi (180–350 Mbps) & use IBO Player / SS IPTV ([Full Tizen Checklist](https://iptv-uk.org/devices/samsung-smart-tv)) |
| **LG Smart TV (webOS 3.0+)** | TruMotion judder on 50 Hz PAL sports feeds | Disable aggressive De-Judder and check [LG webOS Setup Notes](https://iptv-uk.org/devices/lg-smart-tv) |
| **Amazon Fire TV Stick 4K / Max** | 60 Hz default output stutters on UK 50 FPS feeds | Enable `Match Original Frame Rate` + Downloader shortcode `29938` ([Firestick Guide](https://iptv-uk.org/best-iptv-firestick)) |

## UK ISP Weekend Throttling Filters (Saturday 15:00 GMT)

- **Virgin Media:** Disable *WebSafe / Child Safe* inside My Virgin Media ([Router Walkthrough](https://iptv-uk.org/fix/virgin-media)).
- **BT Broadband:** Disable *BT Web Protect* via My BT ([BT Guide](https://iptv-uk.org/fix/bt-broadband)).
- **DNS Test Tool:** Run `node dns-check.mjs` locally to compare Cloudflare (`1.1.1.1`), Google (`8.8.8.8`), and Quad9 (`9.9.9.9`) resolution latency before editing router/player DNS.

Reference site: [IPTV UK](https://iptv-uk.org)
## Interactive Utilities & Mirrors
- [Interactive UK 50 FPS Bandwidth & Smart TV Compatibility Checker](https://progood443-lgtm.github.io/uk-tv-bandwidth-checker/)
- [Google Apps Script UK Streaming Diagnostic Sheet](https://script.google.com/macros/s/AKfycbwDt_qVXBSEjmdPrd73r7RetOXPUyHkGuc5gYZpuO8vp9lRU7uNEsbCdVbATQ8u3LWojA/exec)
- [Google Sites UK 50 FPS Diagnostics Hub](https://sites.google.com/view/iptvukdiagnosticshub)
- [Public Google Doc Technical Reference](https://docs.google.com/document/d/e/2PACX-1vQPs-Tp0Udg14nZVtr3OcxBKmCvkbSFHqs7jewAuyuJfjfB67dODktOo8x7-Iw1SrancOhH8Flp6Dhn/pub)
- [UK Broadband & Telehouse Peering Nodes Map](https://www.google.com/maps/d/viewer?mid=1CiUK9NAStjOQUikZ9u52_T5rz-vmIV8)
- [GitHub Gist UK 50 FPS Bitrate & ISP Matrix](https://gist.github.com/progood443-lgtm/d20b1e2cc7a86b893943a1c96fe15ba2)
- [Google Sheets UK Bitrate & ISP Filter Matrix](https://docs.google.com/spreadsheets/d/e/2PACX-1vQBkLWshaJq-8QGQv9znIXojVCrV-IZNWB8DcODZIUOR2zOctiL0rzEqiriGXkg2qogIOvBBpoMMCcw/pubhtml)
- [Google Colab Python 50 FPS Headroom Analyzer](https://colab.research.google.com/drive/1v81PQ6j_NcboN9ERiq3Enu9Ezp92GSj3)
- [UK Blogger Virgin, BT & Sky DNS Setup Guide](https://uk50fpsdiagnostics.blogspot.com/2026/12/uk-virgin-media-bt-sky-isp-dns-tuning.html)
- [Medium Smart TV vs Firestick 2026 Deep Dive](https://medium.com/@progood443/why-samsung-and-lg-smart-tvs-dont-need-a-firestick-in-2026-409c58a1909a)
- [Firestick 4K Downloader 29938 & 50 Hz PAL Guide (Telegraph)](https://telegra.ph/Firestick-4K-Downloader-29938--50-Hz-PAL-Calibration-Guide-UK-2026-12-01)
- [Quick UK Weekend Sports Buffering Cheatsheet (Telegraph)](https://telegra.ph/Quick-weekend-troubleshooting-checklist-when-UK-live-sports-or-4K-Smart-TV-streams-freeze-at-Saturday-1500-GMT-12-01)
