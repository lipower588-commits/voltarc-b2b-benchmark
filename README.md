# VoltArc Energy — Industrial B2B C&I & Modular LiFePO4 BESS Independent Website Benchmark

A zero-dependency, full-stack B2B export flagship website engineered around the Commercial & Industrial (C&I) Energy Storage sector, benchmarked against global Top 3 leaders (**Sungrow**, **Huawei FusionSolar**, **Pylontech / BYD Energy Storage**).

## Key B2B Growth & Engineering Capabilities
1. **100% Static HTML `<main>` Prerendering (`scripts/build.mjs`)**: Instant indexing by Googlebot, Bingbot, `OAI-SearchBot` (ChatGPT), `PerplexityBot`, and `ClaudeBot` without requiring client-side JS rendering.
2. **GEO & Technical SEO Infrastructure**:
   - `/llms.txt` structured AI Search manufacturer fact sheet
   - `/sitemap.xml` & `/robots.txt` welcoming AI & search crawlers
   - `@type: "Organization"`, `"Product"`, `"BreadcrumbList"`, `"TechArticle"`, and `"FAQPage"` JSON-LD schemas
   - 3 deep technical B2B articles featuring 50-word `The Short Answer` citation blocks and engineering comparison tables
3. **Interactive B2B Buyer Decision Tools**:
   - **C&I BESS Sizing, Peak-Shaving ROI & 20GP Class 9 DG Container Load Calculator** (with 1-click BOM transfer into RFQ)
   - **12-Brand Verified Inverter BMS CAN/RS485 Compatibility Matrix**
   - **13-Parameter Side-by-Side Model Comparison Drawer** & Printable A4 Datasheet Mode
   - **Regional Certification & UN3480 Dangerous Goods Compliance Vault**
4. **Pure-B2B Conversion & Attribution Engine (`server/index.mjs` + `node:sqlite`)**:
   - **Conditional Retail Gatekeeper**: Blocks 1-unit residential DIY inquiries on both frontend and server (`HTTP 422`) to protect ad conversion signals and sales bandwidth
   - **Automated B2B Lead Scoring (`0–100`, `A+ / A / B`)**: Evaluates corporate email domain, MWh capacity tier, port readiness, and page depth
   - **90-Day First-Touch Attribution**: Tracks SEO, AI Search (GEO), Paid B2B Ads, and Cold Outreach across multi-session journeys, inspectable in `/admin-demo/` with 1-click CSV export

## Quick Start (Local Full-Stack with SQLite)
```bash
npm test      # Prerender 12 pages + run full SEO/GEO & SQLite API verification
npm start     # Build & launch http://localhost:8090
```
Or double-click `启动本地独立站.cmd` on Windows.
