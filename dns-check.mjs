#!/usr/bin/env node
import { performance } from "node:perf_hooks";
import dns from "node:dns/promises";

const resolvers = [
  { name: "Cloudflare", ip: "1.1.1.1" },
  { name: "Google DNS", ip: "8.8.8.8" },
  { name: "Quad9", ip: "9.9.9.9" },
];

const testDomains = ["bbc.co.uk", "itv.com", "iptv-uk.org"];

console.log("UK Streaming DNS Resolution Benchmark\n===================================");
for (const r of resolvers) {
  dns.setServers([r.ip]);
  for (const domain of testDomains) {
    const start = performance.now();
    try {
      await dns.resolve4(domain);
      const ms = (performance.now() - start).toFixed(1);
      console.log(`[PASS] ${r.name} (${r.ip}) -> ${domain}: ${ms} ms`);
    } catch {
      console.log(`[WARN] ${r.name} (${r.ip}) -> ${domain}: filtered or timeout`);
    }
  }
}
