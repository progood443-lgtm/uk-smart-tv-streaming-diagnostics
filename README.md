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
