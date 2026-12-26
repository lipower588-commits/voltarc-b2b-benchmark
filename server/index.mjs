import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");
const DATA_DIR = path.join(ROOT, "data");
const DB_PATH = process.env.VOLTARC_DB_PATH || path.join(DATA_DIR, "voltarc_b2b.sqlite");
const PORT = Number(process.env.PORT || 8090);

fs.mkdirSync(DATA_DIR, { recursive: true });
const db = new DatabaseSync(DB_PATH);

db.exec(`
  CREATE TABLE IF NOT EXISTS rfq_leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    reference TEXT UNIQUE NOT NULL,
    created_at TEXT NOT NULL,
    buyer_role TEXT NOT NULL,
    company TEXT NOT NULL,
    contact_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone_whatsapp TEXT NOT NULL,
    country TEXT NOT NULL,
    destination_port TEXT DEFAULT '',
    primary_model TEXT NOT NULL,
    capacity_tier TEXT NOT NULL,
    grid_standard TEXT DEFAULT '',
    inverter_brand TEXT DEFAULT '',
    incoterms TEXT DEFAULT '',
    notes TEXT DEFAULT '',
    lead_score INTEGER NOT NULL,
    lead_tier TEXT NOT NULL,
    first_touch_channel TEXT DEFAULT 'Direct / Bookmark',
    first_touch_source TEXT DEFAULT '',
    first_touch_landing TEXT DEFAULT '/',
    page_trail TEXT DEFAULT '[]',
    raw_attribution TEXT DEFAULT '{}'
  );
`);

// Seed 3 realistic international B2B benchmark records if empty
const countRow = db.prepare("SELECT COUNT(*) AS cnt FROM rfq_leads").get();
if (Number(countRow.cnt) === 0) {
  const ins = db.prepare(`
    INSERT INTO rfq_leads (
      reference, created_at, buyer_role, company, contact_name, email, phone_whatsapp,
      country, destination_port, primary_model, capacity_tier, grid_standard, inverter_brand,
      incoterms, notes, lead_score, lead_tier, first_touch_channel, first_touch_source,
      first_touch_landing, page_trail, raw_attribution
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const seeds = [
    [
      "VA-20261224-884120",
      "2026-12-24T14:22:00Z",
      "epc_contractor",
      "RheinSolar EPC GmbH",
      "Markus Weber",
      "m.weber@rheinsolar-epc.de",
      "+49 171 4492810",
      "Germany",
      "Hamburg",
      "VA-Stack 260L",
      "1–5 MWh (Multi-Cabinet C&I Plant)",
      "400Vac 3P4W 50Hz",
      "Integrated VoltArc All-in-One PCS",
      "CIF Destination Sea Port",
      "6 × VA-Stack 260L (1.56 MWh) peak shaving for cold-chain warehouse near Frankfurt; EN 50549-1 + VDE 4110 required.",
      94,
      "A+ Priority EPC/Distributor",
      "AI Search (GEO)",
      "chatgpt.com",
      "/insights/liquid-cooled-vs-air-cooled-ci-bess-roi/",
      JSON.stringify(["/insights/liquid-cooled-vs-air-cooled-ci-bess-roi/", "/products/va-stack-260l/", "/compliance/", "/rfq/"]),
      JSON.stringify({ first_touch: { channel: "AI Search (GEO)", utm_source: "chatgpt.com", landing_page: "/insights/liquid-cooled-vs-air-cooled-ci-bess-roi/" } })
    ],
    [
      "VA-20261225-519044",
      "2026-12-25T09:40:00Z",
      "distributor",
      "Highveld Energy Wholesale Pty",
      "Sipho Nkosi",
      "procurement@highveldsolar.co.za",
      "+27 82 559 1034",
      "South Africa",
      "Durban",
      "Mixed 20GP Container (LV + HV)",
      "250 kWh – 1 MWh (1 × 20GP Container)",
      "400Vac 3P4W 50Hz",
      "Deye",
      "FOB Shenzhen / Ningbo",
      "First 20GP DG mix: 96 × VA-Rack LV512 + 2 × VA-Cube HV143 pre-flashed for Deye 12K/50K hybrid inverters + NRS 097 dossier.",
      88,
      "A+ Priority EPC/Distributor",
      "Organic Search (SEO)",
      "google",
      "/insights/first-container-bess-distributor-stocking-guide/",
      JSON.stringify(["/insights/first-container-bess-distributor-stocking-guide/", "/products/va-rack-lv512/", "/rfq/"]),
      JSON.stringify({ first_touch: { channel: "Organic Search (SEO)", utm_source: "google", landing_page: "/insights/first-container-bess-distributor-stocking-guide/" } })
    ],
    [
      "VA-20261226-302918",
      "2026-12-26T03:15:00Z",
      "epc_contractor",
      "Andes Microgrid SpA",
      "Diego Morales",
      "dmorales@andesmicrogrid.cl",
      "+56 9 8741 2290",
      "Chile",
      "San Antonio",
      "VA-Cube HV143",
      "250 kWh – 1 MWh (1 × 20GP Container)",
      "400Vac 3P4W 50Hz",
      "Solis / GoodWe / ATESS",
      "CIF Destination Sea Port",
      "3 × VA-Cube HV143 for agricultural solar+diesel hybrid irrigation microgrid in Atacama region.",
      84,
      "A+ Priority EPC/Distributor",
      "Paid B2B Ads",
      "linkedin_b2b",
      "/?utm_source=linkedin_b2b&utm_medium=cpc",
      JSON.stringify(["/", "/products/va-cube-hv143/", "/rfq/"]),
      JSON.stringify({ first_touch: { channel: "Paid B2B Ads", utm_source: "linkedin_b2b", landing_page: "/?utm_source=linkedin_b2b&utm_medium=cpc" } })
    ]
  ];
  for (const row of seeds) ins.run(...row);
}

// Memory-safe sliding-window rate limiter with expired-key eviction
const rateMap = new Map();
function checkRateLimit(ip) {
  const now = Date.now();
  if (rateMap.size > 500) {
    for (const [k, v] of rateMap) {
      if (now - v.start > 60_000) rateMap.delete(k);
    }
  }
  const rec = rateMap.get(ip);
  if (!rec || now - rec.start > 60_000) {
    rateMap.set(ip, { start: now, count: 1 });
    return true;
  }
  rec.count += 1;
  return rec.count <= 15;
}

function evaluateLeadQuality(body, trailLen) {
  let score = 45;
  const freeMail = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "qq.com", "163.com", "icloud.com"];
  const domain = ((body.email || "").split("@")[1] || "").toLowerCase();
  if (domain && !freeMail.includes(domain)) score += 20;
  const cap = body.capacity_tier || "";
  if (cap.includes("1–5 MWh") || cap.includes("Annual")) score += 25;
  else if (cap.includes("250 kWh")) score += 18;
  else score += 10;
  if ((body.destination_port || "").trim().length >= 2) score += 5;
  if ((body.inverter_brand || "").trim()) score += 5;
  if (trailLen >= 3) score += 4;
  const finalScore = Math.min(99, score);
  const tier =
    finalScore >= 80
      ? "A+ Priority EPC/Distributor"
      : finalScore >= 65
        ? "A Qualified B2B"
        : "B Standard Commercial";
  return { finalScore, tier };
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml"
};

function sendJson(res, status, obj) {
  const payload = JSON.stringify(obj);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": "no-store"
  });
  res.end(payload);
}

function readJsonBody(req, maxBytes = 32_768) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error("Payload too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}"));
      } catch (e) {
        reject(e);
      }
    });
    req.on("error", reject);
  });
}

export function createAppServer() {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
    const pathname = decodeURIComponent(url.pathname);

    // API 1: Health check
    if (req.method === "GET" && pathname === "/api/healthz") {
      const c = db.prepare("SELECT COUNT(*) AS cnt FROM rfq_leads").get();
      return sendJson(res, 200, {
        status: "ok",
        service: "voltarc-b2b-ess",
        db_leads_count: Number(c.cnt),
        uptime_sec: Math.round(process.uptime())
      });
    }

    // API 2: Submit Qualified B2B RFQ
    if (req.method === "POST" && pathname === "/api/rfq") {
      const ip = (req.headers["x-forwarded-for"] || req.socket.remoteAddress || "local").toString().split(",")[0].trim();
      if (!checkRateLimit(ip)) {
        return sendJson(res, 429, { accepted: false, error: "Too many RFQ submissions; please wait 1 minute." });
      }

      let body;
      try {
        body = await readJsonBody(req);
      } catch {
        return sendJson(res, 400, { accepted: false, error: "Invalid JSON payload." });
      }

      // Hard Server-Side Retail Gatekeeper
      if (body.buyer_role === "retail_homeowner") {
        return sendJson(res, 422, {
          accepted: false,
          error: "VoltArc supplies factory-direct to commercial EPCs and wholesale distributors only. Single-unit residential DIY orders are not accepted."
        });
      }

      const allowedRoles = new Set(["epc_contractor", "distributor", "ci_facility", "oem_integrator"]);
      if (!allowedRoles.has(body.buyer_role)) {
        return sendJson(res, 400, { accepted: false, error: "Valid B2B buyer_role is required." });
      }

      const company = String(body.company || "").trim().slice(0, 120);
      const contactName = String(body.contact_name || "").trim().slice(0, 80);
      const email = String(body.email || "").trim().slice(0, 140);
      const phone = String(body.phone_whatsapp || "").trim().slice(0, 50);
      const country = String(body.country || "").trim().slice(0, 80);

      if (!company || !contactName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !phone || !country) {
        return sendJson(res, 400, { accepted: false, error: "Company, contact name, valid email, phone/WhatsApp, and country are required." });
      }

      const attr = body.attribution || {};
      const ft = attr.first_touch || {};
      const trail = Array.isArray(attr.page_trail) ? attr.page_trail.slice(0, 12) : [];
      const { finalScore, tier } = evaluateLeadQuality(body, trail.length);

      const dateTag = new Date().toISOString().slice(0, 10).replace(/-/g, "");
      const rand = Math.floor(100000 + Math.random() * 900000);
      const reference = `VA-${dateTag}-${rand}`;
      const createdAt = new Date().toISOString();

      db.prepare(`
        INSERT INTO rfq_leads (
          reference, created_at, buyer_role, company, contact_name, email, phone_whatsapp,
          country, destination_port, primary_model, capacity_tier, grid_standard, inverter_brand,
          incoterms, notes, lead_score, lead_tier, first_touch_channel, first_touch_source,
          first_touch_landing, page_trail, raw_attribution
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        reference,
        createdAt,
        body.buyer_role,
        company,
        contactName,
        email,
        phone,
        country,
        String(body.destination_port || "").trim().slice(0, 80),
        String(body.primary_model || "VA-Stack 260L").slice(0, 100),
        String(body.capacity_tier || "250 kWh – 1 MWh").slice(0, 100),
        String(body.grid_standard || "").slice(0, 100),
        String(body.inverter_brand || "").slice(0, 100),
        String(body.incoterms || "").slice(0, 80),
        String(body.notes || "").slice(0, 2500),
        finalScore,
        tier,
        String(ft.channel || "Direct / Bookmark").slice(0, 60),
        String(ft.utm_source || "").slice(0, 80),
        String(ft.landing_page || "/").slice(0, 220),
        JSON.stringify(trail),
        JSON.stringify(attr).slice(0, 4000)
      );

      return sendJson(res, 201, {
        accepted: true,
        reference,
        lead_score: finalScore,
        lead_tier: tier
      });
    }

    // API 3: Admin Leads & Attribution Summary
    if (req.method === "GET" && pathname === "/api/admin/leads") {
      const rows = db.prepare(`
        SELECT id, reference, created_at, buyer_role, company, contact_name, email, phone_whatsapp,
               country, destination_port, primary_model, capacity_tier, grid_standard, inverter_brand,
               incoterms, notes, lead_score, lead_tier, first_touch_channel, first_touch_source,
               first_touch_landing, page_trail
        FROM rfq_leads
        ORDER BY id DESC
        LIMIT 100
      `).all();

      const leads = rows.map((r) => ({
        ...r,
        attribution: {
          first_touch: {
            channel: r.first_touch_channel,
            utm_source: r.first_touch_source,
            landing_page: r.first_touch_landing
          },
          page_trail: JSON.parse(r.page_trail || "[]")
        }
      }));

      return sendJson(res, 200, { count: leads.length, leads });
    }

    // Static Prerendered File Serving
    let safeRel = path.normalize(pathname).replace(/^(\.\.[/\\])+/, "");
    let targetPath = path.join(DIST, safeRel);
    if (!targetPath.startsWith(DIST)) {
      res.writeHead(403);
      return res.end("Forbidden");
    }

    if (fs.existsSync(targetPath) && fs.statSync(targetPath).isDirectory()) {
      targetPath = path.join(targetPath, "index.html");
    }

    if (!fs.existsSync(targetPath) || !fs.statSync(targetPath).isFile()) {
      const notFoundPage = path.join(DIST, "404.html");
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      return res.end(fs.existsSync(notFoundPage) ? fs.readFileSync(notFoundPage) : "404 Not Found");
    }

    const ext = path.extname(targetPath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME[ext] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "SAMEORIGIN",
      "Referrer-Policy": "strict-origin-when-cross-origin"
    });
    fs.createReadStream(targetPath).pipe(res);
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const srv = createAppServer();
  srv.listen(PORT, "0.0.0.0", () => {
    console.log(`[VoltArc B2B Server] Live at http://localhost:${PORT} (SQLite: ${DB_PATH})`);
  });
}
