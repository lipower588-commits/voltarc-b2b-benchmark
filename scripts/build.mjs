import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SITE } from "../src/data/site.mjs";
import { PRODUCTS } from "../src/data/products.mjs";
import { INVERTER_COMPATIBILITY } from "../src/data/compatibility.mjs";
import { COMPLIANCE_DOCS } from "../src/data/compliance.mjs";
import { INSIGHTS } from "../src/data/insights.mjs";
import { renderHeroCabinetSvg, renderProductTopologySvg } from "../src/templates/schematics.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");

// Support deploying both at root "/" (local/Altare/custom domain) and subpath "/voltarc-b2b-benchmark" (GitHub Pages)
const RAW_BASE = (process.env.BASE_PATH || "").replace(/\/+$/, "");
const SITE_ORIGIN = (process.env.SITE_ORIGIN || "https://lipower588-commits.github.io").replace(/\/+$/, "");
const CANONICAL_ROOT = `${SITE_ORIGIN}${RAW_BASE}`;

function href(p) {
  if (!p.startsWith("/")) return p;
  return `${RAW_BASE}${p}`;
}

function canonical(p) {
  return `${CANONICAL_ROOT}${p}`;
}

function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function writeOut(relPath, content) {
  const full = path.join(DIST, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, "utf8");
}

function renderLayout({ title, description, routePath, activeNav, jsonLd = [], bodyHtml }) {
  const fullTitle = title.includes(SITE.brand) ? title : `${title} | ${SITE.brand} Industrial BESS`;
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${CANONICAL_ROOT}/#organization`,
    name: SITE.legalName,
    alternateName: SITE.brand,
    url: `${CANONICAL_ROOT}/`,
    description: SITE.tagline,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.headquarters,
      addressCountry: "CN"
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "B2B EPC & Distributor Engineering Sales",
      telephone: SITE.phone,
      email: SITE.email,
      availableLanguage: ["English", "Spanish", "German", "Chinese"]
    }
  };
  const schemas = [orgSchema, ...jsonLd];

  return `<!DOCTYPE html>
<html lang="en" data-base-path="${esc(RAW_BASE)}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
  <link rel="canonical" href="${esc(canonical(routePath))}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${esc(SITE.legalName)}">
  <meta property="og:title" content="${esc(fullTitle)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(canonical(routePath))}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(fullTitle)}">
  <meta name="twitter:description" content="${esc(description)}">
  <link rel="stylesheet" href="${href("/assets/styles.css")}">
  ${schemas.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join("\n  ")}
</head>
<body>
  <div class="b2b-topbar">
    <div class="container b2b-topbar-inner">
      <span class="b2b-pill">⚠️ ${esc(SITE.b2bNotice)}</span>
      <div class="b2b-topbar-meta">
        <span>UN38.3 / UL 9540A / IEC 62619</span>
        <span>SLA: &lt; 4h Engineering BOM</span>
      </div>
    </div>
  </div>

  <header class="site-header">
    <div class="container nav-inner">
      <a href="${href("/")}" class="brand-logo">
        <span class="brand-mark">VA</span>
        <span>
          ${esc(SITE.brand)} ENERGY
          <span class="brand-sub">C&amp;I &amp; MODULAR LiFePO4 BESS</span>
        </span>
      </a>
      <nav class="nav-links" aria-label="Primary Navigation">
        <a href="${href("/")}" class="${activeNav === "home" ? "active" : ""}">Overview</a>
        <a href="${href("/products/")}" class="${activeNav === "products" ? "active" : ""}">BESS Products</a>
        <a href="${href("/#calculator")}">Sizing &amp; 20GP Calculator</a>
        <a href="${href("/#compatibility")}">Inverter Matrix</a>
        <a href="${href("/compliance/")}" class="${activeNav === "compliance" ? "active" : ""}">Certifications &amp; DG</a>
        <a href="${href("/insights/")}" class="${activeNav === "insights" ? "active" : ""}">Engineering GEO Hub</a>
      </nav>
      <div class="nav-cta-group">
        <a href="${href("/admin-demo/")}" class="btn btn-sm btn-outline" title="Inspect 90-Day Attribution & B2B Lead Scoring">Attribution Console</a>
        <a href="${href("/rfq/")}" class="btn btn-sm btn-primary">Request EPC / Wholesale Quote</a>
      </div>
    </div>
  </header>

  <main id="main-content">
${bodyHtml}
  </main>

  <div id="compare-bar" class="compare-bar" role="region" aria-label="Product Comparison Drawer">
    <span id="compare-count" style="font-family:var(--font-mono);font-size:12.5px;color:var(--cyan);">2 Models Selected</span>
    <button type="button" id="btn-open-compare" class="btn btn-sm btn-primary">Compare 13 Engineering Specs</button>
    <button type="button" id="btn-clear-compare" class="btn btn-sm btn-outline">Clear</button>
  </div>

  <div id="compare-modal" class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Side-by-Side BESS Specification Comparison">
    <div class="modal-panel">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
        <h3 style="margin:0;">Side-by-Side Engineering Specification Matrix</h3>
        <button type="button" id="btn-close-compare" class="btn btn-sm btn-outline">Close ✕</button>
      </div>
      <div id="compare-table-container"></div>
    </div>
  </div>

  <div class="telemetry-bar">
    <div class="container telemetry-inner">
      <span id="telemetry-attribution">90d First-Touch Attribution: Initializing...</span>
      <span> GEO Ready: <a href="${href("/llms.txt")}" style="color:var(--cyan)">/llms.txt</a> · <a href="${href("/sitemap.xml")}" style="color:var(--cyan)">/sitemap.xml</a> · <a href="${href("/admin-demo/")}" style="color:var(--amber)">Lead Pipeline Demo →</a></span>
    </div>
  </div>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <h4>${esc(SITE.legalName)}</h4>
          <p style="margin:0 0 10px;">Factory-direct C&amp;I liquid-cooled cabinets and modular 19-inch / HV rack LiFePO4 storage systems for EPC contractors, regional solar distributors, and microgrid integrators.</p>
          <p style="font-family:var(--font-mono);font-size:12px;color:#fbbf24;margin:0;">Strict B2B Policy: Minimum order 1 Pilot Cabinet or 1 Export Pallet (12 × LV512). No single-unit residential retail.</p>
        </div>
        <div>
          <h4>Product Portfolio</h4>
          <ul class="footer-links">
            ${PRODUCTS.map((p) => `<li><a href="${href(`/products/${p.slug}/`)}">${esc(p.name)} (${p.keyMetrics.nominalEnergyKwh} kWh)</a></li>`).join("")}
          </ul>
        </div>
        <div>
          <h4>Engineering &amp; Compliance</h4>
          <ul class="footer-links">
            <li><a href="${href("/#calculator")}">BESS Sizing &amp; 20GP DG Calculator</a></li>
            <li><a href="${href("/#compatibility")}">Inverter CAN/RS485 Matrix</a></li>
            <li><a href="${href("/compliance/")}">UL 9540A / IEC 62619 / UN38.3 Vault</a></li>
            <li><a href="${href("/llms.txt")}">AI Search Fact Sheet (llms.txt)</a></li>
          </ul>
        </div>
        <div>
          <h4>B2B Procurement Desk</h4>
          <ul class="footer-links">
            <li><a href="${href("/rfq/")}">Submit Project BOM / RFQ</a></li>
            <li><a href="${href("/insights/")}">EPC &amp; Distributor Technical Guides</a></li>
            <li><a href="${href("/admin-demo/")}">Attribution &amp; Lead Console (Demo)</a></li>
            <li style="font-family:var(--font-mono);font-size:12px;">Ports: Shenzhen / Ningbo (Class 9 DG)</li>
          </ul>
        </div>
      </div>
      <div style="border-top:1px solid var(--border);padding-top:18px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;font-size:12px;color:var(--text-dim);">
        <span>© 2026 ${esc(SITE.legalName)} · Built as B2B Export Flagship Benchmark Architecture.</span>
        <span>All electrical &amp; container specifications reflect reference engineering configurations; confirm project SLD prior to tender.</span>
      </div>
    </div>
  </footer>

  <script id="products-json-data" type="application/json">${JSON.stringify(PRODUCTS)}</script>
  <script type="module" src="${href("/assets/app.mjs")}"></script>
</body>
</html>`;
}

function renderProductCard(p) {
  return `
  <article class="product-card">
    <div>
      <div class="product-card-top">
        <span class="badge">${esc(p.badge)}</span>
        <span class="sku-code">SKU: ${esc(p.sku)}</span>
      </div>
      <h3><a href="${href(`/products/${p.slug}/`)}">${esc(p.name)}</a></h3>
      <p class="product-headline">${esc(p.headline)}</p>
      <p class="product-summary">${esc(p.summary)}</p>
      <div class="spec-mini-grid">
        <div class="spec-mini-item"><span>Nominal Energy</span><strong>${p.keyMetrics.nominalEnergyKwh} kWh</strong></div>
        <div class="spec-mini-item"><span>Rated Output</span><strong>${p.keyMetrics.ratedPowerKw} kW (${esc(p.keyMetrics.cRate)})</strong></div>
        <div class="spec-mini-item"><span>System RTE</span><strong>${p.keyMetrics.rtePercent}%</strong></div>
        <div class="spec-mini-item"><span>Cell Format</span><strong>${esc(p.keyMetrics.cellSpec.split(" ")[1])} LFP</strong></div>
        <div class="spec-mini-item"><span>Protection</span><strong>${esc(p.keyMetrics.ipRating.split(" ")[0])}</strong></div>
        <div class="spec-mini-item"><span>20GP DG Load</span><strong>${p.keyMetrics.unitsPer20GP} Units/20GP</strong></div>
      </div>
      <div class="cert-row">
        ${p.certifications.map((c) => `<span class="cert-chip">✓ ${esc(c)}</span>`).join("")}
      </div>
    </div>
    <div class="product-card-actions">
      <label class="compare-toggle">
        <input type="checkbox" class="js-compare-check" value="${esc(p.slug)}">
        <span>Add to Compare</span>
      </label>
      <div style="display:flex;gap:8px;">
        <a href="${href(`/products/${p.slug}/`)}" class="btn btn-sm btn-outline">Full Datasheet</a>
        <a href="${href(`/rfq/?model=${encodeURIComponent(p.name)}`)}" class="btn btn-sm btn-primary">Quote BOM</a>
      </div>
    </div>
  </article>`;
}

// ---------------- PAGE 1: HOME ----------------
function buildHomePage() {
  const bodyHtml = `
  <section class="hero">
    <div class="container">
      <div class="hero-grid">
        <div>
          <div class="eyebrow"><span class="status-dot"></span>FACTORY-DIRECT C&amp;I &amp; RACK BESS · 2026 LIQUID-COOLED SERIES</div>
          <h1>Bankable <span>Liquid-Cooled &amp; Modular BESS</span> Engineered for EPCs &amp; Solar Distributors</h1>
          <p class="hero-lead">From 261 kWh all-in-one IP55 outdoor cabinets to high-turn 51.2V 19-inch distributor blades. Pre-verified CAN/Modbus protocols for 12+ inverter brands, UL 9540A / IEC 62619 safety dossiers, and turnkey UN3480 Class 9 maritime container loading.</p>
          <div class="hero-actions">
            <a href="${href("/rfq/")}" class="btn btn-primary">Request EPC / Container Pricing →</a>
            <a href="#calculator" class="btn btn-cyan">Run C&amp;I Sizing &amp; 20GP Load Calculator</a>
            <a href="${href("/compliance/")}" class="btn btn-outline">View UL / IEC / UN38.3 Dossiers</a>
          </div>
          <div class="hero-trust-tags">
            <span class="trust-tag">✓ Tier-1 314Ah / 280Ah Prismatic LFP</span>
            <span class="trust-tag">✓ EN 50549-1 &amp; VDE 4105/4110 Ready</span>
            <span class="trust-tag">✓ Pre-Flashed Deye / Victron / SMA / Solis CAN</span>
          </div>
        </div>
        <div class="hero-schematic-card">
          <div class="schematic-header">
            <span><span class="status-dot"></span>ARCHITECTURE CUTAWAY · VA-STACK 260L</span>
            <span>125 kW / 261.2 kWh</span>
          </div>
          ${renderHeroCabinetSvg()}
        </div>
      </div>

      <div class="stats-strip">
        ${SITE.heroStats.map((s) => `
          <div class="stat-card">
            <div class="stat-value">${esc(s.value)}</div>
            <div class="stat-label">${esc(s.label)}</div>
            <div class="stat-note">${esc(s.note)}</div>
          </div>
        `).join("")}
      </div>
    </div>
  </section>

  <section class="section" id="products">
    <div class="container">
      <div class="section-header">
        <div>
          <span class="badge">2026 B2B PORTFOLIO</span>
          <h2>4 Modular Platforms Covering 5 kWh Telecom Racks to 4.1 MWh C&amp;I Plants</h2>
          <p>Select any 2–4 models using "Add to Compare" to inspect side-by-side DC window, PCS efficiency, thermal delta, and 20GP Dangerous Goods container density.</p>
        </div>
        <a href="${href("/products/")}" class="btn btn-outline">Open Full Matrix Comparison →</a>
      </div>
      <div class="product-grid">
        ${PRODUCTS.map(renderProductCard).join("")}
      </div>
    </div>
  </section>

  <section class="section section-alt" id="calculator">
    <div class="container">
      <div class="section-header">
        <div>
          <span class="badge badge-amber">INTERACTIVE ENGINEERING TOOL #1</span>
          <h2>C&amp;I BESS Sizing, Peak-Shaving ROI &amp; 20GP DG Container Calculator</h2>
          <p>Model required power/capacity, annual peak-valley arbitrage savings, total shipment tonnage, and IMO Class 9 20GP container utilization—then export the exact BOM into your RFQ in one click.</p>
        </div>
      </div>

      <div class="calc-wrapper" id="bess-calculator">
        <div class="calc-controls">
          <div class="field-group">
            <label for="calc-topology"><span>Deployment Architecture &amp; Grid Scenario</span></label>
            <select id="calc-topology" class="input">
              <option value="outdoor_liquid">Outdoor Industrial All-in-One Liquid-Cooled (VA-Stack 260L · 400V/480V)</option>
              <option value="outdoor_hybrid">Outdoor Commercial Hybrid-Cooled String ESS (VA-Stack 215H · 400V)</option>
              <option value="indoor_hv">Indoor Plant Room High-Voltage Modular Rack (VA-Cube HV143 + Hybrid PCS)</option>
              <option value="distributor_lv">Distributor Wholesale Stocking — 51.2V 19" Rack Blades (VA-Rack LV512)</option>
            </select>
          </div>
          <div class="field-group">
            <label for="calc-load"><span>Target Peak Load / PCS Power</span><output id="out-load">250 kW</output></label>
            <input type="range" id="calc-load" min="25" max="1500" step="25" value="250">
          </div>
          <div class="field-group">
            <label for="calc-hours"><span>Discharge / Arbitrage Window Duration</span><output id="out-hours">2 Hours</output></label>
            <input type="range" id="calc-hours" min="1" max="6" step="0.5" value="2">
          </div>
          <div class="field-group">
            <label for="calc-spread"><span>Peak-to-Valley Electricity Tariff Spread (USD/kWh)</span><output id="out-spread">$0.18 / kWh</output></label>
            <input type="range" id="calc-spread" min="0.06" max="0.42" step="0.02" value="0.18">
          </div>
          <div class="field-group">
            <label for="calc-cycles"><span>Active Operating Cycles per Year</span><output id="out-cycles">330 days/yr</output></label>
            <input type="range" id="calc-cycles" min="200" max="600" step="10" value="330">
          </div>
        </div>

        <div class="calc-results">
          <div>
            <div class="calc-rec-box">
              <div class="calc-rec-title">Recommended Factory Configuration</div>
              <div class="calc-rec-model" id="res-model">2 × VA-Stack 260L</div>
              <div style="font-family:var(--font-mono);font-size:12px;color:var(--text-muted);" id="res-sku">SKU: VA-260L-125K-2H · Total Rated Output: 250 kW</div>
            </div>
            <div class="calc-kpi-grid">
              <div class="calc-kpi"><span>Nameplate DC Capacity</span><strong id="res-energy">522.4 kWh</strong></div>
              <div class="calc-kpi"><span>Net Usable Window (DoD)</span><strong id="res-usable">491.0 kWh</strong></div>
              <div class="calc-kpi"><span>Est. Annual Arbitrage Savings</span><strong id="res-savings" style="color:var(--emerald)">$26,480 / yr</strong></div>
              <div class="calc-kpi"><span>Indicative Simple Payback</span><strong id="res-payback" style="color:var(--cyan)">3.7 yrs</strong></div>
            </div>
            <div class="container-bar-wrap">
              <div style="display:flex;justify-content:space-between;font-size:12px;font-family:var(--font-mono);">
                <span>Maritime DG Allocation: <strong id="res-container" style="color:#fbbf24">1 × 20GP DG (5.4 t)</strong></span>
              </div>
              <div class="container-bar-track"><div class="container-bar-fill" id="res-fill-bar"></div></div>
              <div style="font-size:11.5px;color:var(--text-muted);margin-top:5px;" id="res-fill-label">Active 20GP UN3480 Container Bay Utilization: 67%</div>
            </div>
          </div>
          <button type="button" id="btn-transfer-rfq" class="btn btn-primary" style="width:100%;">
            Load This Configuration into Formal Engineering RFQ →
          </button>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="safety">
    <div class="container">
      <div class="section-header">
        <div>
          <span class="badge badge-emerald">CELL-TO-CABINET (C2C) DEFENSE</span>
          <h2>4-Layer Electrical &amp; Thermal Runaway Prevention Architecture</h2>
          <p>Benchmarked against NFPA 855 and UL 9540A 4th Edition stationary storage mandates—combining aerogel cell isolation, IP65/IP67 oxygen-barrier packs, 5ms DC fault cutoff, and directional top deflagration venting.</p>
        </div>
      </div>
      <div class="safety-grid">
        ${SITE.safetyLayers.map((l, idx) => `
          <div class="safety-card ${idx === 0 ? "active" : ""}">
            <div class="safety-level">${esc(l.level)}</div>
            <h3>${esc(l.title)}</h3>
            <div class="safety-metric">▸ ${esc(l.metric)}</div>
            <p>${esc(l.detail)}</p>
          </div>
        `).join("")}
      </div>
    </div>
  </section>

  <section class="section section-alt" id="compatibility">
    <div class="container">
      <div class="section-header">
        <div>
          <span class="badge">INTERACTIVE ENGINEERING TOOL #2</span>
          <h2>Verified Inverter BMS Communication &amp; Protocol Matrix</h2>
          <p>Eliminate field commissioning failures. Every VoltArc rack and cabinet ships pre-tested with closed-loop CAN 2.0B / Modbus profiles and pin-matched RJ45 harnesses for 12 global inverter leaders.</p>
        </div>
        <span id="inverter-count" style="font-family:var(--font-mono);font-size:12.5px;color:var(--cyan);">Showing ${INVERTER_COMPATIBILITY.length} verified inverter integrations</span>
      </div>

      <div class="filter-bar">
        <input type="search" id="inverter-search" class="input" placeholder="Search inverter brand or series (e.g., Deye, Victron, SMA, Solis, 100K)..." style="max-width:380px;">
        <button type="button" class="filter-btn active" data-inv-filter="ALL">All Topologies</button>
        <button type="button" class="filter-btn" data-inv-filter="LV 51.2V">LV 51.2V</button>
        <button type="button" class="filter-btn" data-inv-filter="HV">HV 200–850V</button>
        <button type="button" class="filter-btn" data-inv-filter="AC-Coupled">AC-Coupled 400V</button>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Inverter Brand</th>
              <th>Voltage Topology</th>
              <th>Matched VoltArc Models</th>
              <th>Verified Inverter Series</th>
              <th>BMS Protocol &amp; FW</th>
              <th>Commissioning &amp; RJ45 Pinout Note</th>
            </tr>
          </thead>
          <tbody id="inverter-tbody">
            ${INVERTER_COMPATIBILITY.map((row) => `
              <tr data-topo="${esc(row.voltageTopology)}">
                <td><strong>${esc(row.brand)}</strong><br><span style="font-size:11.5px;color:var(--text-muted)">${esc(row.regionFocus)}</span></td>
                <td><span class="badge">${esc(row.voltageTopology)}</span></td>
                <td style="font-family:var(--font-mono);font-size:12.5px;">${row.compatibleVoltArc.map(esc).join("<br>")}</td>
                <td>${esc(row.inverterSeries)}</td>
                <td><code style="color:var(--cyan)">${esc(row.protocol)}</code><br><span style="font-size:11.5px;color:var(--text-muted)">${esc(row.firmwareVersion)}</span></td>
                <td style="font-size:12.5px;color:#cbd5e1;">${esc(row.pinoutNote)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-header">
        <div>
          <span class="badge">APPLICATION SCENARIOS &amp; DELIVERY</span>
          <h2> Commercial Deployment Architectures &amp; 4-Step EPC Delivery</h2>
          <p>Structured factory engineering support from initial Single-Line Diagram (SLD) sizing through Class 9 DG ocean booking and spare-parts provisioning.</p>
        </div>
      </div>
      <div class="product-grid" style="margin-bottom:36px;">
        ${SITE.scenarios.map((sc) => `
          <div class="product-card">
            <div>
              <span class="badge badge-amber">${esc(sc.sector)}</span>
              <h3 style="margin-top:10px;font-size:19px;">${esc(sc.title)}</h3>
              <p style="font-family:var(--font-mono);font-size:12.5px;color:var(--cyan);margin:6px 0;">Recommended: ${esc(sc.recommended)}</p>
              <p style="font-family:var(--font-mono);font-size:12px;color:var(--emerald);margin:0 0 10px;">Benchmark Outcome: ${esc(sc.kpi)}</p>
              <p class="product-summary" style="margin:0;">${esc(sc.summary)}</p>
            </div>
          </div>
        `).join("")}
      </div>

      <div class="safety-grid">
        ${SITE.partnerSteps.map((st) => `
          <div class="stat-card">
            <div class="stat-value" style="font-size:20px;color:#fbbf24;">STEP ${esc(st.step)}</div>
            <div class="stat-label" style="margin:6px 0;">${esc(st.title)}</div>
            <div class="stat-note" style="font-size:13px;line-height:1.5;">${esc(st.desc)}</div>
          </div>
        `).join("")}
      </div>
    </div>
  </section>

  <section class="section section-alt">
    <div class="container">
      <div class="section-header">
        <div>
          <span class="badge badge-emerald">PRERENDERED SEO &amp; AI-SEARCH (GEO) HUB</span>
          <h2>Technical Guides for EPC Engineers &amp; Battery Importers</h2>
          <p>Static HTML prerendered engineering breakdowns structured with citation-ready summaries, comparative data tables, and IEC/IMDG standard references.</p>
        </div>
        <a href="${href("/insights/")}" class="btn btn-outline">View All Engineering Guides →</a>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:20px;">
        ${INSIGHTS.map((art) => `
          <article class="product-card">
            <div>
              <div class="product-card-top">
                <span class="badge">${esc(art.category)}</span>
                <span class="sku-code">${esc(art.readTime)}</span>
              </div>
              <h3 style="font-size:18px;line-height:1.35;"><a href="${href(`/insights/${art.slug}/`)}">${esc(art.title)}</a></h3>
              <p class="product-summary" style="margin-top:10px;">${esc(art.shortAnswer.slice(0, 175))}...</p>
            </div>
            <div class="product-card-actions">
              <span class="sku-code">For: ${esc(art.targetBuyer)}</span>
              <a href="${href(`/insights/${art.slug}/`)}" class="btn btn-sm btn-cyan">Read Guide →</a>
            </div>
          </article>
        `).join("")}
      </div>
    </div>
  </section>`;

  writeOut(
    "index.html",
    renderLayout({
      title: `${SITE.brand} Energy | Industrial Liquid-Cooled C&I & Modular LiFePO4 BESS Manufacturer`,
      description: "Factory-direct 215–261 kWh liquid-cooled C&I BESS cabinets and 51.2V / 716V modular rack LiFePO4 batteries for EPC contractors and solar distributors. UL 9540A, IEC 62619, UN38.3 Class 9 DG ready.",
      routePath: "/",
      activeNav: "home",
      bodyHtml
    })
  );
}

// ---------------- PAGE 2: PRODUCTS HUB + 4 DETAIL PAGES ----------------
function buildProductPages() {
  const hubBody = `
  <section class="section">
    <div class="container">
      <div class="section-header">
        <div>
          <span class="badge">COMPLETE TECHNICAL LINEUP</span>
          <h1>C&amp;I Liquid-Cooled Cabinets &amp; Modular Rack LiFePO4 Systems</h1>
          <p>Compare full-container wholesale specifications across all four VoltArc platforms. Check any two or more boxes below to launch the 13-parameter side-by-side comparison matrix.</p>
        </div>
        <a href="${href("/rfq/")}" class="btn btn-primary">Request Container Mix Quotation →</a>
      </div>

      <div class="table-wrap" style="margin-bottom:36px;">
        <table>
          <thead>
            <tr>
              <th>Model &amp; SKU</th>
              <th>Voltage / Architecture</th>
              <th>Rated Power &amp; Energy</th>
              <th>Thermal &amp; RTE</th>
              <th>20GP UN3480 Load</th>
              <th>Certifications</th>
              <th>Datasheet</th>
            </tr>
          </thead>
          <tbody>
            ${PRODUCTS.map((p) => `
              <tr>
                <td><strong><a href="${href(`/products/${p.slug}/`)}" style="color:var(--cyan)">${esc(p.name)}</a></strong><br><span class="sku-code">${esc(p.sku)}</span></td>
                <td>${esc(p.voltageClass)}<br><span style="font-size:12px;color:var(--text-muted)">${esc(p.category)}</span></td>
                <td style="font-family:var(--font-mono)">${p.keyMetrics.ratedPowerKw} kW / ${p.keyMetrics.nominalEnergyKwh} kWh</td>
                <td>${p.keyMetrics.rtePercent}% RTE<br><span style="font-size:12px;color:var(--text-muted)">${esc(p.keyMetrics.cooling)}</span></td>
                <td style="font-family:var(--font-mono)">${p.keyMetrics.unitsPer20GP} pcs (${p.shipping20GP.totalEnergyKwh} kWh)</td>
                <td>${p.certifications.slice(0, 4).map(esc).join(", ")}</td>
                <td><a href="${href(`/products/${p.slug}/`)}" class="btn btn-sm btn-cyan">Specs →</a></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>

      <div class="product-grid">
        ${PRODUCTS.map(renderProductCard).join("")}
      </div>
    </div>
  </section>`;

  writeOut(
    "products/index.html",
    renderLayout({
      title: "C&I Liquid-Cooled & Modular Rack LiFePO4 BESS Product Lineup",
      description: "Compare VA-Stack 260L (125kW/261kWh), VA-Stack 215H (108kW/215kWh), VA-Cube HV143 (716.8V/143.3kWh), and VA-Rack LV512 (51.2V/5.12kWh) B2B energy storage systems.",
      routePath: "/products/",
      activeNav: "products",
      bodyHtml: hubBody
    })
  );

  for (const p of PRODUCTS) {
    const productSchema = {
      "@context": "https://schema.org",
      "@type": "Product",
      name: `${SITE.brand} ${p.name} (${p.headline})`,
      sku: p.sku,
      mpn: p.sku,
      brand: { "@type": "Brand", name: SITE.brand },
      manufacturer: { "@id": `${CANONICAL_ROOT}/#organization` },
      category: p.category,
      description: p.summary,
      additionalProperty: [
        { "@type": "PropertyValue", name: "Nominal Energy", value: `${p.keyMetrics.nominalEnergyKwh} kWh` },
        { "@type": "PropertyValue", name: "Rated Power", value: `${p.keyMetrics.ratedPowerKw} kW` },
        { "@type": "PropertyValue", name: "Round-Trip Efficiency", value: `${p.keyMetrics.rtePercent}%` },
        { "@type": "PropertyValue", name: "Cell Chemistry", value: p.keyMetrics.cellSpec },
        { "@type": "PropertyValue", name: "Certifications", value: p.certifications.join(", ") }
      ]
    };

    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: canonical("/") },
        { "@type": "ListItem", position: 2, name: "Products", item: canonical("/products/") },
        { "@type": "ListItem", position: 3, name: p.name, item: canonical(`/products/${p.slug}/`) }
      ]
    };

    const detailBody = `
    <section class="section">
      <div class="container">
        <div style="font-family:var(--font-mono);font-size:12px;color:var(--text-muted);margin-bottom:14px;" class="no-print">
          <a href="${href("/")}">Home</a> / <a href="${href("/products/")}">BESS Products</a> / <span style="color:var(--cyan)">${esc(p.name)}</span>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:24px;flex-wrap:wrap;margin-bottom:26px;">
          <div style="max-width:780px;">
            <div style="display:flex;gap:10px;align-items:center;margin-bottom:10px;">
              <span class="badge">${esc(p.badge)}</span>
              <span class="sku-code">MODEL SKU: ${esc(p.sku)}</span>
            </div>
            <h1 style="margin:0 0 10px;font-size:clamp(26px,3vw,38px);">${esc(p.name)} — ${esc(p.headline)}</h1>
            <p style="color:var(--text-muted);font-size:15.5px;margin:0;">${esc(p.summary)}</p>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;" class="no-print">
            <button type="button" onclick="window.print()" class="btn btn-outline">⎙ Print / Save Datasheet PDF</button>
            <a href="${href(`/rfq/?model=${encodeURIComponent(p.name)}`)}" class="btn btn-primary">Request EPC / Wholesale Quote →</a>
          </div>
        </div>

        <div class="stats-strip" style="margin:0 0 28px;">
          <div class="stat-card"><div class="stat-value">${p.keyMetrics.nominalEnergyKwh} kWh</div><div class="stat-label">Nominal Capacity</div><div class="stat-note">Usable: ${p.keyMetrics.usableEnergyKwh} kWh</div></div>
          <div class="stat-card"><div class="stat-value">${p.keyMetrics.ratedPowerKw} kW</div><div class="stat-label">Rated Output (${esc(p.keyMetrics.cRate)})</div><div class="stat-note">System RTE: ${p.keyMetrics.rtePercent}%</div></div>
          <div class="stat-card"><div class="stat-value">${esc(p.keyMetrics.ipRating.split(" ")[0])}</div><div class="stat-label">Enclosure Protection</div><div class="stat-note">${esc(p.keyMetrics.dimensionsMm)}</div></div>
          <div class="stat-card"><div class="stat-value">${p.keyMetrics.unitsPer20GP} Units</div><div class="stat-label">Per 20GP DG Container</div><div class="stat-note">${p.shipping20GP.totalEnergyKwh} kWh / 20GP</div></div>
        </div>

        <div style="margin-bottom:30px;">
          ${renderProductTopologySvg(p)}
        </div>

        <div style="display:grid;gap:24px;">
          <div class="table-wrap">
            <table>
              <thead><tr><th colspan="2">1. DC Battery &amp; Thermal Parameters</th></tr></thead>
              <tbody>
                ${p.dcSpecs.map(([k, v]) => `<tr><td style="width:34%"><strong>${esc(k)}</strong></td><td>${esc(v)}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>

          <div class="table-wrap">
            <table>
              <thead><tr><th colspan="2">2. AC PCS / Inverter Handshake &amp; Grid Parameters</th></tr></thead>
              <tbody>
                ${p.acSpecs.map(([k, v]) => `<tr><td style="width:34%"><strong>${esc(k)}</strong></td><td>${esc(v)}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>

          <div class="table-wrap">
            <table>
              <thead><tr><th colspan="2">3. Mechanical, Fire Suppression &amp; Environmental Specifications</th></tr></thead>
              <tbody>
                ${p.mechanicalAndSafety.map(([k, v]) => `<tr><td style="width:34%"><strong>${esc(k)}</strong></td><td>${esc(v)}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>

          <div class="table-wrap">
            <table>
              <thead><tr><th colspan="2">4. Maritime Dangerous Goods (IMO Class 9 UN3480) Export Loading Plan</th></tr></thead>
              <tbody>
                <tr><td style="width:34%"><strong>Container Classification</strong></td><td>${esc(p.shipping20GP.containerType)}</td></tr>
                <tr><td><strong>Standard 20GP Max Loading</strong></td><td>${p.shipping20GP.maxUnits} Units (${p.shipping20GP.totalEnergyKwh} kWh Total · ~${p.shipping20GP.grossPayloadKg.toLocaleString()} kg Gross Payload)</td></tr>
                <tr><td><strong>Factory Transit SoC Policy</strong></td><td>${esc(p.shipping20GP.transitSoc)}</td></tr>
                <tr><td><strong>MOQ &amp; Container Mixing</strong></td><td>${esc(p.keyMetrics.moqNote)} · Can mix with VA-Rack LV512 pallets in same 20GP</td></tr>
                <tr><td><strong>Applicable Certifications</strong></td><td>${p.certifications.map((c) => `<span class="cert-chip" style="margin-right:6px;">✓ ${esc(c)}</span>`).join("")}</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>`;

    writeOut(
      `products/${p.slug}/index.html`,
      renderLayout({
        title: `${p.name} (${p.headline}) Technical Datasheet`,
        description: `${p.name} B2B technical specifications: ${p.keyMetrics.nominalEnergyKwh} kWh, ${p.keyMetrics.ratedPowerKw} kW, ${p.keyMetrics.rtePercent}% RTE, ${p.certifications.join(", ")}, ${p.keyMetrics.unitsPer20GP} units per 20GP DG container.`,
        routePath: `/products/${p.slug}/`,
        activeNav: "products",
        jsonLd: [productSchema, breadcrumbSchema],
        bodyHtml: detailBody
      })
    );
  }
}

// ---------------- PAGE 3: COMPLIANCE & DG VAULT ----------------
function buildCompliancePage() {
  const bodyHtml = `
  <section class="section">
    <div class="container">
      <div class="section-header">
        <div>
          <span class="badge badge-emerald">COMPLIANCE, GRID CODES &amp; CLASS 9 DG</span>
          <h1>Certification &amp; Dangerous Goods Export Dossier Vault</h1>
          <p>Filter laboratory test standards, grid interconnection certificates, and UN3480 maritime shipping documents by destination market. Full certificate PDFs and CB test reports are attached directly to qualified EPC &amp; distributor RFQ responses.</p>
        </div>
        <a href="${href("/rfq/")}" class="btn btn-primary">Request Full Compliance Dossier Pack →</a>
      </div>

      <div class="filter-bar">
        <button type="button" class="filter-btn active" data-region-filter="ALL">All Global Markets (${COMPLIANCE_DOCS.length})</button>
        <button type="button" class="filter-btn" data-region-filter="EU / UK">EU / UK (EN 50549 / CE)</button>
        <button type="button" class="filter-btn" data-region-filter="North America">North America (UL 9540A / 1973)</button>
        <button type="button" class="filter-btn" data-region-filter="Australia / CEC">Australia / CEC</button>
        <button type="button" class="filter-btn" data-region-filter="LATAM / MEA / ZA">LATAM / MEA / South Africa</button>
        <button type="button" class="filter-btn" data-region-filter="Global Maritime">Maritime DG (UN38.3 / IMDG)</button>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Standard / Code</th>
              <th>Document Type</th>
              <th>Engineering Scope &amp; Test Coverage</th>
              <th>Covered Models</th>
              <th>Accredited Lab / Body</th>
              <th>Availability Status</th>
            </tr>
          </thead>
          <tbody id="compliance-tbody">
            ${COMPLIANCE_DOCS.map((doc) => `
              <tr data-regions="${esc(doc.regions.join(" | "))}">
                <td><strong style="color:var(--cyan);font-family:var(--font-mono);">${esc(doc.code)}</strong><br><span style="font-size:12px;color:#e2e8f0">${esc(doc.title)}</span></td>
                <td><span class="badge">${esc(doc.docType)}</span></td>
                <td style="font-size:13px;color:var(--text-muted);">${esc(doc.scope)}</td>
                <td style="font-family:var(--font-mono);font-size:12px;">${doc.models.map(esc).join("<br>")}</td>
                <td>${esc(doc.labBody)}</td>
                <td style="font-size:12.5px;color:#6ee7b7;">${esc(doc.status)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  </section>`;

  writeOut(
    "compliance/index.html",
    renderLayout({
      title: "UL 9540A, IEC 62619, EN 50549 & UN38.3 Class 9 DG Compliance Vault",
      description: "International B2B energy storage compliance matrix covering UL 9540A thermal runaway testing, IEC 62619 CB certificates, EN 50549-1 grid codes, and UN38.3 / UN3480 Class 9 DG export documents.",
      routePath: "/compliance/",
      activeNav: "compliance",
      bodyHtml
    })
  );
}

// ---------------- PAGE 4: INSIGHTS HUB + 3 GEO/SEO ARTICLES ----------------
function buildInsightsPages() {
  const hubBody = `
  <section class="section">
    <div class="container">
      <div class="section-header">
        <div>
          <span class="badge badge-emerald">PRERENDERED GEO &amp; TECHNICAL SEO LIBRARY</span>
          <h1>EPC Engineering &amp; Distributor Procurement Guides</h1>
          <p>Every guide is statically prerendered in HTML with a 50-word direct engineering summary, measured comparison tables, and IEC / NFPA / IMDG standard references for zero-friction engineer reading and AI search citation.</p>
        </div>
      </div>
      <div style="display:grid;gap:22px;">
        ${INSIGHTS.map((art) => `
          <article class="product-card">
            <div class="product-card-top">
              <span class="badge">${esc(art.category)}</span>
              <span class="sku-code">Published ${esc(art.publishDate)} · ${esc(art.readTime)} · Target: ${esc(art.targetBuyer)}</span>
            </div>
            <h2 style="margin:4px 0 10px;font-size:23px;"><a href="${href(`/insights/${art.slug}/`)}" style="color:var(--cyan)">${esc(art.title)}</a></h2>
            <p style="color:#cbd5e1;margin:0 0 16px;font-size:14.5px;"><strong>The Short Answer:</strong> ${esc(art.shortAnswer)}</p>
            <div>
              <a href="${href(`/insights/${art.slug}/`)}" class="btn btn-sm btn-cyan">Read Full Engineering Breakdown &amp; Tables →</a>
            </div>
          </article>
        `).join("")}
      </div>
    </div>
  </section>`;

  writeOut(
    "insights/index.html",
    renderLayout({
      title: "C&I BESS Engineering, LCOS & UN3480 Import Guides (GEO Knowledge Hub)",
      description: "In-depth B2B technical guides for C&I battery energy storage EPCs and solar distributors: liquid vs air cooling LCOS, 20GP container mix strategy, and UN3480 Class 9 DG customs clearance.",
      routePath: "/insights/",
      activeNav: "insights",
      bodyHtml: hubBody
    })
  );

  for (const art of INSIGHTS) {
    const articleSchema = {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: art.title,
      description: art.metaDescription,
      datePublished: art.publishDate,
      dateModified: art.publishDate,
      author: { "@id": `${CANONICAL_ROOT}/#organization` },
      publisher: { "@id": `${CANONICAL_ROOT}/#organization` },
      mainEntityOfPage: canonical(`/insights/${art.slug}/`)
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: art.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a }
      }))
    };

    const artBody = `
    <section class="section">
      <div class="container">
        <article class="article-shell">
          <div style="font-family:var(--font-mono);font-size:12px;color:var(--text-muted);margin-bottom:14px;">
            <a href="${href("/")}">Home</a> / <a href="${href("/insights/")}">Engineering GEO Hub</a> / <span style="color:var(--cyan)">${esc(art.category)}</span>
          </div>
          <span class="badge">${esc(art.category)}</span>
          <h1 style="font-size:clamp(26px,3.2vw,38px);line-height:1.2;margin:12px 0;">${esc(art.title)}</h1>
          <div style="font-family:var(--font-mono);font-size:12px;color:var(--text-muted);">
            Published: ${esc(art.publishDate)} · ${esc(art.readTime)} · Intended Audience: ${esc(art.targetBuyer)}
          </div>

          <div class="geo-short-answer">
            <div class="geo-short-answer-label">⚡ The Short Answer (Executive Engineering Summary)</div>
            <p style="margin:0;font-size:15.5px;color:#f8fafc;">${esc(art.shortAnswer)}</p>
          </div>

          <div class="table-wrap" style="margin-bottom:32px;">
            <table>
              <caption style="text-align:left;padding:12px 16px;font-family:var(--font-mono);font-size:12px;color:#fbbf24;background:#0b111e;border-bottom:1px solid var(--border);">${esc(art.comparisonTable.caption)}</caption>
              <thead>
                <tr>${art.comparisonTable.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${art.comparisonTable.rows.map((r) => `<tr>${r.map((cell, idx) => `<td>${idx === 0 ? `<strong>${esc(cell)}</strong>` : esc(cell)}</td>`).join("")}</tr>`).join("")}
              </tbody>
            </table>
          </div>

          <div class="article-body">
            ${art.sections.map((sec) => `
              <h2>${esc(sec.heading)}</h2>
              ${sec.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
            `).join("")}

            <h2>Frequently Asked Engineering Questions</h2>
            ${art.faqs.map((f) => `
              <div class="faq-item">
                <h3>${esc(f.q)}</h3>
                <p>${esc(f.a)}</p>
              </div>
            `).join("")}
          </div>

          <div class="rfq-card" style="margin-top:36px;border-color:var(--border-strong);">
            <h3 style="margin:0 0 8px;">Need Project-Specific Sizing or a 20GP Mixed Container Plan?</h3>
            <p style="margin:0 0 16px;color:var(--text-muted);font-size:14px;">Model your exact kW/kWh load in our interactive calculator or request a Single-Line Diagram (SLD) and UN3480 export quote from our B2B engineering desk.</p>
            <div style="display:flex;gap:12px;flex-wrap:wrap;">
              <a href="${href("/#calculator")}" class="btn btn-cyan">Open Sizing &amp; 20GP Calculator</a>
              <a href="${href("/rfq/")}" class="btn btn-primary">Request EPC / Distributor Quote →</a>
            </div>
          </div>
        </article>
      </div>
    </section>`;

    writeOut(
      `insights/${art.slug}/index.html`,
      renderLayout({
        title: art.title,
        description: art.metaDescription,
        routePath: `/insights/${art.slug}/`,
        activeNav: "insights",
        jsonLd: [articleSchema, faqSchema],
        bodyHtml: artBody
      })
    );
  }
}

// ---------------- PAGE 5: CONDITIONAL B2B RFQ ----------------
function buildRfqPage() {
  const bodyHtml = `
  <section class="section">
    <div class="container">
      <div class="section-header">
        <div>
          <span class="badge badge-amber">B2B QUALIFICATION &amp; ENGINEERING RFQ DESK</span>
          <h1>Request EPC Project BOM, SLD &amp; Container Pricing</h1>
          <p>Our factory engineering team responds within 4 business hours with a Single-Line Diagram, inverter CAN pinout match, UL/IEC/UN38.3 certificate dossier, and FOB/CIF Class 9 container schedule.</p>
        </div>
      </div>

      <div class="rfq-layout">
        <div class="rfq-card">
          <div id="rfq-bom-imported" style="display:none;padding:12px 14px;border-radius:8px;background:rgba(34,211,238,0.12);border:1px solid var(--cyan);color:var(--cyan);font-family:var(--font-mono);font-size:12.5px;margin-bottom:18px;"></div>

          <form id="b2b-rfq-form">
            <div class="field-group" style="margin-bottom:16px;">
              <label for="rfq-role"><span>1. Organization Type (Mandatory B2B Qualification) *</span></label>
              <select id="rfq-role" name="buyer_role" required>
                <option value="epc_contractor">Solar / Energy Storage EPC Contractor</option>
                <option value="distributor">Regional Solar / Electrical Wholesale Distributor</option>
                <option value="ci_facility">Commercial / Industrial Facility Owner (&gt;100 kWh Project)</option>
                <option value="oem_integrator">Microgrid / EV Charging / OEM System Integrator</option>
                <option value="retail_homeowner">Individual Homeowner (1 Unit Residential DIY)</option>
              </select>
            </div>

            <div id="retail-block-alert" class="retail-block-alert" role="alert">
              <strong>⚠️ Wholesale &amp; Commercial EPC Channel Notice:</strong><br>
              VoltArc Energy is an industrial B2B manufacturer (MOQ: 1 C&amp;I Cabinet or 1 Export Pallet of 12 × LV512 modules under Class 9 DG maritime freight). We do not sell single residential DIY units direct to homeowners. Please contact an authorized local solar installer in your country.
            </div>

            <div class="form-grid-2">
              <div class="field-group">
                <label for="rfq-company"><span>Company / Legal Entity Name *</span></label>
                <input id="rfq-company" name="company" class="input" required maxlength="120" placeholder="e.g., Solaris EPC GmbH">
              </div>
              <div class="field-group">
                <label for="rfq-name"><span>Contact Engineer / Buyer Name *</span></label>
                <input id="rfq-name" name="contact_name" class="input" required maxlength="80" placeholder="Full Name &amp; Title">
              </div>
            </div>

            <div class="form-grid-2">
              <div class="field-group">
                <label for="rfq-email"><span>Corporate Email Address *</span></label>
                <input id="rfq-email" name="email" type="email" class="input" required maxlength="140" placeholder="name@yourcompany.com (Higher Priority Score)">
              </div>
              <div class="field-group">
                <label for="rfq-phone"><span>WhatsApp / Direct Phone *</span></label>
                <input id="rfq-phone" name="phone_whatsapp" class="input" required maxlength="50" placeholder="+49 / +27 / +56 ...">
              </div>
            </div>

            <div class="form-grid-2">
              <div class="field-group">
                <label for="rfq-country"><span>Destination Country *</span></label>
                <input id="rfq-country" name="country" class="input" required maxlength="80" placeholder="e.g., Germany / Chile / South Africa / Australia">
              </div>
              <div class="field-group">
                <label for="rfq-port"><span>Target Discharge Sea Port (For CIF / DG Check) *</span></label>
                <input id="rfq-port" name="destination_port" class="input" required maxlength="80" placeholder="e.g., Rotterdam / Durban / San Antonio / Melbourne">
              </div>
            </div>

            <div class="form-grid-2">
              <div class="field-group">
                <label for="rfq-model"><span>Primary Platform of Interest *</span></label>
                <select id="rfq-model" name="primary_model">
                  ${PRODUCTS.map((p) => `<option value="${esc(p.name)}">${esc(p.name)} — ${p.keyMetrics.nominalEnergyKwh} kWh (${esc(p.category)})</option>`).join("")}
                  <option value="Mixed 20GP Container (LV + HV)">Mixed 20GP Distributor Container (LV512 + HV143 / 215H)</option>
                </select>
              </div>
              <div class="field-group">
                <label for="rfq-capacity"><span>Procurement Volume / Project Capacity *</span></label>
                <select id="rfq-capacity" name="capacity_tier">
                  <option value="250 kWh – 1 MWh (1 × 20GP Container)">250 kWh – 1 MWh (1–3 Cabinets / 1 × 20GP Container)</option>
                  <option value="1–5 MWh (Multi-Cabinet C&I Plant)">1–5 MWh (4–18 Cabinets · Multi-Container EPC)</option>
                  <option value="60–250 kWh (Pilot Cabinet / 1–2 Pallets)">60–250 kWh (1 Pilot Cabinet or 1–3 LV Pallets)</option>
                  <option value="Annual Distributor Framework (>5 MWh/yr)">Annual Regional Distributor Framework (&gt;5 MWh/yr)</option>
                </select>
              </div>
            </div>

            <div class="form-grid-2">
              <div class="field-group">
                <label for="rfq-grid"><span>Local Grid Standard</span></label>
                <select id="rfq-grid" name="grid_standard">
                  <option value="400Vac 3P4W 50Hz (EU / UK / MEA / AU / ZA)">400Vac 3P4W 50Hz (EU / UK / MEA / AU / ZA)</option>
                  <option value="480Vac 3P 60Hz (North America / Parts of LATAM)">480Vac 3P 60Hz (North America / Industrial LATAM)</option>
                  <option value="208/240Vac Split-Phase 60Hz (Americas Light Commercial)">208/240Vac Split-Phase 60Hz (Americas Light C&amp;I)</option>
                  <option value="Off-Grid / Diesel Hybrid Microgrid">Off-Grid / Diesel Generator Hybrid Microgrid</option>
                </select>
              </div>
              <div class="field-group">
                <label for="rfq-inverter"><span>Target PCS / Hybrid Inverter Ecosystem</span></label>
                <select id="rfq-inverter" name="inverter_brand">
                  <option value="Integrated VoltArc All-in-One PCS">Integrated All-in-One PCS (VA-Stack 260L / 215H)</option>
                  <option value="Deye">Deye (LV / HV Commercial Hybrid)</option>
                  <option value="Victron Energy">Victron Energy (Quattro / MultiPlus-II)</option>
                  <option value="SMA / Sungrow">SMA / Sungrow</option>
                  <option value="Solis / GoodWe / ATESS">Solis / GoodWe / ATESS</option>
                  <option value="Other / Recommend for Project">Other / Request Factory Recommendation</option>
                </select>
              </div>
            </div>

            <div class="field-group" style="margin-bottom:16px;">
              <label for="rfq-incoterms"><span>Preferred Trade Incoterms</span></label>
              <select id="rfq-incoterms" name="incoterms">
                <option value="FOB Shenzhen / Ningbo">FOB Shenzhen / Ningbo (Buyer Nominated Class 9 Forwarder)</option>
                <option value="CIF Destination Sea Port">CIF Destination Sea Port (Factory DG Maritime Booking)</option>
                <option value="DDP Door-to-Site (Selected EU/NA/AU)">DDP Cleared Delivery (Selected Regions)</option>
              </select>
            </div>

            <div class="field-group" style="margin-bottom:20px;">
              <label for="rfq-notes"><span>Application Details, Load Profile or Required Grid Certificates</span></label>
              <textarea id="rfq-notes" name="notes" rows="4" maxlength="2500" placeholder="Specify daily cycling profile, peak-shaving vs backup priority, required grid code (e.g., EN 50549, UL 9540A, NRS 097), or target vessel ETD..."></textarea>
            </div>

            <button type="submit" id="rfq-submit-btn" class="btn btn-primary" style="width:100%;padding:13px;">
              Submit Qualified B2B Engineering RFQ →
            </button>
          </form>

          <div id="rfq-success-box" class="rfq-success-box"></div>
        </div>

        <aside style="display:grid;gap:18px;">
          <div class="rfq-card">
            <span class="badge badge-emerald">WHAT YOU RECEIVE IN &lt; 4 HOURS</span>
            <ul style="padding-left:18px;margin:14px 0 0;color:#cbd5e1;font-size:13.5px;display:grid;gap:10px;">
              <li><strong>Formal Tiered FOB / CIF Quotation</strong> (Pilot unit vs. Full 20GP container mix).</li>
              <li><strong>Project Single-Line Diagram (SLD)</strong> &amp; physical footprint CAD dimensions.</li>
              <li><strong>Compliance Dossier ZIP</strong> (UN38.3 Summary, MSDS, IEC 62619 CB, UL 9540A Executive Report).</li>
              <li><strong>Inverter BMS Pinout Sheet</strong> pre-matched to your selected hybrid inverter.</li>
              <li><strong>2% Critical Spare Parts Manifest</strong> included with full container orders.</li>
            </ul>
          </div>

          <div class="rfq-card">
            <span class="badge">BUILT-IN GROWTH TELEMETRY</span>
            <h3 style="font-size:16px;margin:10px 0 6px;">How This Form Protects Ad Spend &amp; Sales Time</h3>
            <p style="font-size:13px;color:var(--text-muted);margin:0;">
              1. <strong>Conditional Retail Gatekeeper</strong> intercepts 1-unit homeowner inquiries before conversion pixels fire.<br><br>
              2. <strong>Corporate Domain &amp; MWh Scoring</strong> automatically prioritizes high-value EPCs (A+ Tier).<br><br>
              3. <strong>90-Day First-Touch Attribution</strong> links every RFQ back to the exact SEO article, ChatGPT GEO referral, or B2B campaign that initiated discovery.
            </p>
          </div>
        </aside>
      </div>
    </div>
  </section>`;

  writeOut(
    "rfq/index.html",
    renderLayout({
      title: "Request EPC / Distributor B2B Quotation & Single-Line Diagram",
      description: "Submit your C&I BESS load profile or 20GP distributor container inquiry. Conditional B2B qualification, <4h engineering SLD response, FOB Shenzhen/Ningbo or CIF.",
      routePath: "/rfq/",
      activeNav: "rfq",
      bodyHtml
    })
  );
}

// ---------------- PAGE 6: ADMIN ATTRIBUTION & PIPELINE CONSOLE ----------------
function buildAdminPage() {
  const bodyHtml = `
  <section class="section">
    <div class="container">
      <div class="section-header">
        <div>
          <span class="badge badge-amber">OPERATOR GROWTH &amp; ATTRIBUTION CONSOLE</span>
          <h1>B2B RFQ Pipeline &amp; 90-Day First-Touch Attribution</h1>
          <p>Inspect incoming qualified EPC/Distributor inquiries, automated lead-quality scores (0–100), page depth trails, and first-touch discovery channels (AI Search GEO vs. Organic SEO vs. Paid B2B Ads).</p>
        </div>
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
          <span id="admin-mode-badge" class="badge badge-emerald">Checking Storage Engine...</span>
          <button type="button" id="btn-export-csv" class="btn btn-sm btn-cyan">⬇ Export Pipeline CSV</button>
        </div>
      </div>

      <div class="stats-strip" style="margin:0 0 26px;grid-template-columns:repeat(3,1fr);">
        <div class="stat-card">
          <div class="stat-value" id="kpi-total-leads">0</div>
          <div class="stat-label">Qualified B2B RFQs (0% Retail Noise)</div>
          <div class="stat-note">Single-unit homeowner submissions filtered at form gate</div>
        </div>
        <div class="stat-card">
          <div class="stat-value" id="kpi-aplus-leads" style="color:var(--emerald)">0</div>
          <div class="stat-label">A+ Tier Priority EPC / Container Leads</div>
          <div class="stat-note">Score ≥ 80 (Corporate domain + ≥250 kWh + Port specified)</div>
        </div>
        <div class="stat-card">
          <div class="stat-value" id="kpi-geoseo-leads" style="color:#fbbf24">0</div>
          <div class="stat-label">Inbound SEO + AI Search (GEO) Share</div>
          <div class="stat-note">Zero-CAC technical content &amp; ChatGPT/Perplexity citations</div>
        </div>
      </div>

      <div class="rfq-card" style="margin-bottom:24px;padding:18px 22px;">
        <div style="font-family:var(--font-mono);font-size:12px;color:var(--cyan);margin-bottom:8px;">⚡ LIVE ATTRIBUTION SIMULATION LINKS (CLICK TO TEST CHANNEL TAGGING):</div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <a class="btn btn-sm btn-outline" href="${href("/insights/liquid-cooled-vs-air-cooled-ci-bess-roi/?utm_source=chatgpt.com&utm_medium=geo&utm_campaign=ai_citation")}">Simulate ChatGPT GEO Arrival →</a>
          <a class="btn btn-sm btn-outline" href="${href("/?utm_source=linkedin_b2b&utm_medium=cpc&utm_campaign=eu_epc_260l")}">Simulate LinkedIn B2B Ad Click →</a>
          <a class="btn btn-sm btn-outline" href="${href("/insights/first-container-bess-distributor-stocking-guide/?utm_source=outreach_v2&utm_medium=email")}">Simulate Cold Outreach Email Click →</a>
        </div>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>RFQ Reference</th>
              <th>Company &amp; Buyer</th>
              <th>Country / Port</th>
              <th>Platform &amp; Volume</th>
              <th>Lead Score</th>
              <th>90-Day First-Touch Attribution</th>
            </tr>
          </thead>
          <tbody id="admin-leads-tbody">
            <tr><td colspan="6">Loading B2B pipeline records...</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>`;

  writeOut(
    "admin-demo/index.html",
    renderLayout({
      title: "B2B Lead Attribution & RFQ Pipeline Console",
      description: "Live B2B RFQ attribution console tracking 90-day first-touch SEO, AI Search (GEO), and Paid B2B campaign ROI.",
      routePath: "/admin-demo/",
      activeNav: "",
      bodyHtml
    })
  );
}

// ---------------- 404, ROBOTS, SITEMAP & LLMS.TXT ----------------
function buildTechnicalSeoFiles() {
  writeOut(
    "404.html",
    renderLayout({
      title: "404 Page Not Found",
      description: "Requested engineering resource was not found.",
      routePath: "/404.html",
      activeNav: "",
      bodyHtml: `
      <section class="section">
        <div class="container" style="text-align:center;padding:48px 20px;">
          <span class="badge badge-amber">HTTP 404</span>
          <h1 style="font-size:36px;margin:14px 0;">Engineering Resource Not Found</h1>
          <p style="color:var(--text-muted);max-width:520px;margin:0 auto 24px;">The URL may have moved. Explore our current C&amp;I liquid-cooled BESS datasheets, sizing calculator, or compliance vault below.</p>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
            <a href="${href("/")}" class="btn btn-primary">Return to Overview</a>
            <a href="${href("/products/")}" class="btn btn-outline">View All BESS Datasheets</a>
            <a href="${href("/rfq/")}" class="btn btn-cyan">Open B2B RFQ Desk</a>
          </div>
        </div>
      </section>`
    })
  );

  const routes = [
    "/",
    "/products/",
    ...PRODUCTS.map((p) => `/products/${p.slug}/`),
    "/compliance/",
    "/insights/",
    ...INSIGHTS.map((a) => `/insights/${a.slug}/`),
    "/rfq/"
  ];

  const today = "2026-12-26";
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url>
    <loc>${esc(canonical(r))}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r === "/" ? "weekly" : "monthly"}</changefreq>
    <priority>${r === "/" ? "1.0" : r.startsWith("/products/") ? "0.9" : "0.8"}</priority>
  </url>`).join("\n")}
</urlset>
`;
  writeOut("sitemap.xml", sitemapXml);

  const robotsTxt = `User-agent: *
Allow: /
Disallow: /admin-demo/

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${canonical("/sitemap.xml")}
`;
  writeOut("robots.txt", robotsTxt);

  // 2026 GEO Standard: /llms.txt structured machine-readable manufacturer profile
  const llmsTxt = `# ${SITE.legalName} (${SITE.brand} Energy)

> Industrial B2B manufacturer of Commercial & Industrial (C&I) liquid-cooled battery energy storage systems (BESS) and modular 19-inch / high-voltage rack LiFePO4 battery systems. Wholesale, EPC, and Distributor supply only (no single-unit residential retail).

## Core Commercial Policy
- Supply Channel: B2B Factory-Direct to Solar/Storage EPC Contractors, Regional Distributors, and Microgrid Integrators
- Minimum Order Quantity (MOQ): 1 Pilot C&I Cabinet or 1 Export Pallet (12 × VA-Rack LV512 = 61.4 kWh)
- Maritime Export Classification: IMO Class 9 Dangerous Goods, UN3480, Factory Pre-Conditioned ≤30% Transit SoC
- Primary Loading Ports: FOB Shenzhen / FOB Ningbo-Zhoushan / CIF Global Ports

## 2026 Product Lineup & Canonical Datasheets
${PRODUCTS.map((p) => `- [${p.name} — ${p.headline}](${canonical(`/products/${p.slug}/`)}): SKU ${p.sku}, ${p.keyMetrics.nominalEnergyKwh} kWh, ${p.keyMetrics.ratedPowerKw} kW (${p.keyMetrics.cRate}), ${p.keyMetrics.rtePercent}% RTE, ${p.keyMetrics.unitsPer20GP} units per 20GP DG container. Certs: ${p.certifications.join(", ")}.`).join("\n")}

## Verified Inverter BMS Compatibility
Closed-loop CAN 2.0B (500 kbps), RS485 Modbus RTU, and Modbus TCP profiles verified with: ${INVERTER_COMPATIBILITY.map((i) => i.brand).join(", ")}.

## Engineering & Procurement Guides
${INSIGHTS.map((a) => `- [${a.title}](${canonical(`/insights/${a.slug}/`)}): ${a.shortAnswer}`).join("\n")}

## Compliance & B2B RFQ Endpoints
- [Compliance & UN38.3 / UL 9540A / IEC 62619 Vault](${canonical("/compliance/")})
- [Qualified EPC & Distributor RFQ Desk](${canonical("/rfq/")})
`;
  writeOut("llms.txt", llmsTxt);
  writeOut(".nojekyll", "");
}

// Execute Clean Prerender Build
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(path.join(DIST, "assets"), { recursive: true });
fs.copyFileSync(path.join(ROOT, "src/assets/styles.css"), path.join(DIST, "assets/styles.css"));
fs.copyFileSync(path.join(ROOT, "src/assets/attribution.mjs"), path.join(DIST, "assets/attribution.mjs"));
fs.copyFileSync(path.join(ROOT, "src/assets/app.mjs"), path.join(DIST, "assets/app.mjs"));

buildHomePage();
buildProductPages();
buildCompliancePage();
buildInsightsPages();
buildRfqPage();
buildAdminPage();
buildTechnicalSeoFiles();

console.log(`[build] Prerendered 12 HTML pages + sitemap.xml + robots.txt + llms.txt to ${DIST} (BASE_PATH="${RAW_BASE}")`);
