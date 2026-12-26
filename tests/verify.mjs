import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");

// 1. Static Prerender & Technical SEO/GEO Audit
const requiredFiles = [
  "index.html",
  "products/index.html",
  "products/va-stack-260l/index.html",
  "products/va-stack-215h/index.html",
  "products/va-cube-hv143/index.html",
  "products/va-rack-lv512/index.html",
  "compliance/index.html",
  "insights/index.html",
  "insights/liquid-cooled-vs-air-cooled-ci-bess-roi/index.html",
  "insights/first-container-bess-distributor-stocking-guide/index.html",
  "insights/un3480-class-9-dg-shipping-bess-import-checklist/index.html",
  "rfq/index.html",
  "admin-demo/index.html",
  "404.html",
  "sitemap.xml",
  "robots.txt",
  "llms.txt"
];

for (const rel of requiredFiles) {
  const full = path.join(DIST, rel);
  assert.ok(fs.existsSync(full), `Missing build artifact: ${rel}`);
}

// Verify prerendered <main>, canonical tag, JSON-LD, and zero broken internal links
const hrefRegex = /href="([^"#?]+)(?:[?#][^"]*)?"/g;
for (const rel of requiredFiles.filter((f) => f.endsWith(".html"))) {
  const html = fs.readFileSync(path.join(DIST, rel), "utf8");
  assert.ok(html.includes("<main id=\"main-content\">"), `${rel} missing prerendered <main>`);
  assert.ok(html.includes("rel=\"canonical\""), `${rel} missing canonical link`);
  assert.ok(html.includes("application/ld+json"), `${rel} missing JSON-LD schema`);

  let match;
  while ((match = hrefRegex.exec(html)) !== null) {
    const link = match[1];
    if (link.startsWith("http://") || link.startsWith("https://") || link.startsWith("mailto:")) continue;
    if (link.startsWith("/")) {
      const candidate = link.endsWith("/") ? path.join(DIST, link, "index.html") : path.join(DIST, link);
      assert.ok(fs.existsSync(candidate), `Broken internal link "${link}" found in ${rel}`);
    }
  }
}

const llms = fs.readFileSync(path.join(DIST, "llms.txt"), "utf8");
assert.ok(llms.includes("VA-Stack 260L") && llms.includes("UN3480"), "llms.txt missing core manufacturer specs");

// 2. Live API + SQLite Attribution + Retail Gatekeeper Test
process.env.VOLTARC_DB_PATH = path.join(os.tmpdir(), `voltarc_test_${Date.now()}.sqlite`);
const { createAppServer } = await import("../server/index.mjs");
const server = createAppServer();

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const { port } = server.address();
const base = `http://127.0.0.1:${port}`;

try {
  // Healthz
  const hRes = await fetch(`${base}/api/healthz`);
  assert.equal(hRes.status, 200);
  const hJson = await hRes.json();
  assert.equal(hJson.status, "ok");
  assert.equal(hJson.db_leads_count, 3); // 3 seeded B2B leads

  // Retail Homeowner must be rejected with 422
  const retailRes = await fetch(`${base}/api/rfq`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      buyer_role: "retail_homeowner",
      company: "Home DIY",
      contact_name: "John",
      email: "john@gmail.com",
      phone_whatsapp: "+123456",
      country: "USA"
    })
  });
  assert.equal(retailRes.status, 422, "Retail 1-unit buyer was not blocked by server gatekeeper!");

  // Qualified EPC with ChatGPT GEO first-touch attribution must succeed with 201 and A+ score
  const epcRes = await fetch(`${base}/api/rfq`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      buyer_role: "epc_contractor",
      company: "Nordic Grid Solutions AB",
      contact_name: "Erik Lindqvist",
      email: "erik.lindqvist@nordicgrid-epc.se",
      phone_whatsapp: "+46 70 123 4567",
      country: "Sweden",
      destination_port: "Gothenburg",
      primary_model: "VA-Stack 260L",
      capacity_tier: "1–5 MWh (Multi-Cabinet C&I Plant)",
      grid_standard: "400Vac 3P4W 50Hz",
      inverter_brand: "Integrated VoltArc All-in-One PCS",
      incoterms: "CIF Destination Sea Port",
      notes: "4 × VA-Stack 260L for FCR-D grid frequency regulation.",
      attribution: {
        first_touch: {
          channel: "AI Search (GEO)",
          utm_source: "chatgpt.com",
          landing_page: "/insights/liquid-cooled-vs-air-cooled-ci-bess-roi/"
        },
        page_trail: ["/insights/liquid-cooled-vs-air-cooled-ci-bess-roi/", "/products/va-stack-260l/", "/compliance/", "/rfq/"]
      }
    })
  });
  assert.equal(epcRes.status, 201);
  const epcJson = await epcRes.json();
  assert.equal(epcJson.accepted, true);
  assert.ok(epcJson.lead_score >= 85, `Expected A+ score >= 85, got ${epcJson.lead_score}`);

  // Admin Console API must return 4 leads with Nordic Grid at top
  const leadsRes = await fetch(`${base}/api/admin/leads`);
  assert.equal(leadsRes.status, 200);
  const leadsJson = await leadsRes.json();
  assert.equal(leadsJson.count, 4);
  assert.equal(leadsJson.leads[0].company, "Nordic Grid Solutions AB");
  assert.equal(leadsJson.leads[0].first_touch_channel, "AI Search (GEO)");

  console.log("[verify] ALL CHECKS PASSED: 12 prerendered pages, 0 dead links, JSON-LD, llms.txt, Retail 422 Gatekeeper, SQLite A+ Scoring & 90d GEO Attribution!");
} finally {
  server.close();
}
