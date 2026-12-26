import { initAttribution, getAttributionPayload } from "./attribution.mjs";

const BASE = document.documentElement.dataset.basePath || "";
const LOCAL_LEADS_KEY = "voltarc_demo_leads_v1";
const BOM_DRAFT_KEY = "voltarc_calc_bom_v1";

function withBase(p) {
  return `${BASE}${p}`;
}

// 1. Interactive C&I BESS Sizing, ROI & 20GP DG Container Calculator
function initCalculator() {
  const form = document.getElementById("bess-calculator");
  if (!form) return;

  const loadEl = document.getElementById("calc-load");
  const hoursEl = document.getElementById("calc-hours");
  const spreadEl = document.getElementById("calc-spread");
  const cyclesEl = document.getElementById("calc-cycles");
  const scenarioEl = document.getElementById("calc-topology");

  const catalog = {
    outdoor_liquid: {
      name: "VA-Stack 260L",
      sku: "VA-260L-125K-2H",
      kwh: 261.2,
      usable: 245.5,
      kw: 125,
      rte: 0.908,
      weightKg: 2680,
      per20gp: 3,
      estPricePerKwh: 148
    },
    outdoor_hybrid: {
      name: "VA-Stack 215H",
      sku: "VA-215H-108K-2H",
      kwh: 215.0,
      usable: 204.2,
      kw: 108,
      rte: 0.912,
      weightKg: 2540,
      per20gp: 3,
      estPricePerKwh: 152
    },
    indoor_hv: {
      name: "VA-Cube HV143",
      sku: "VA-HV143-716V",
      kwh: 143.36,
      usable: 136.2,
      kw: 100,
      rte: 0.945,
      weightKg: 1390,
      per20gp: 8,
      estPricePerKwh: 136
    },
    distributor_lv: {
      name: "VA-Rack LV512",
      sku: "VA-LV512-100A",
      kwh: 5.12,
      usable: 4.86,
      kw: 4.1,
      rte: 0.95,
      weightKg: 48,
      per20gp: 144,
      estPricePerKwh: 122
    }
  };

  function recompute() {
    const loadKw = Number(loadEl.value || 250);
    const durationH = Number(hoursEl.value || 2);
    const spread = Number(spreadEl.value || 0.18);
    const cyclesPerYear = Number(cyclesEl.value || 330);
    const topo = scenarioEl.value || "outdoor_liquid";

    document.getElementById("out-load").textContent = `${loadKw} kW`;
    document.getElementById("out-hours").textContent = `${durationH} Hours`;
    document.getElementById("out-spread").textContent = `$${spread.toFixed(2)} / kWh`;
    document.getElementById("out-cycles").textContent = `${cyclesPerYear} days/yr`;

    const model = catalog[topo];
    const reqEnergyKwh = loadKw * durationH;
    const unitsByEnergy = Math.ceil(reqEnergyKwh / model.usable);
    const unitsByPower = Math.ceil(loadKw / model.kw);
    let units = Math.max(1, unitsByEnergy, unitsByPower);
    if (topo === "distributor_lv" && units < 12) units = 12; // 1 export pallet MOQ

    const totalNameplateKwh = units * model.kwh;
    const totalUsableKwh = units * model.usable;
    const totalPowerKw = units * model.kw;
    const totalWeightKg = units * model.weightKg;
    const containers20gp = Math.ceil(units / model.per20gp);
    const lastContainerFill = Math.min(100, Math.round(((units % model.per20gp || model.per20gp) / model.per20gp) * 100));

    const annualDischargedKwh = totalUsableKwh * model.rte * cyclesPerYear;
    const annualSavingsUsd = annualDischargedKwh * spread;
    const estimatedFobUsd = totalNameplateKwh * model.estPricePerKwh;
    const paybackYears = annualSavingsUsd > 0 ? (estimatedFobUsd * 1.28) / annualSavingsUsd : 0;

    document.getElementById("res-model").textContent = `${units} × ${model.name}`;
    document.getElementById("res-sku").textContent = `SKU: ${model.sku} · Total Rated Output: ${totalPowerKw.toFixed(0)} kW`;
    document.getElementById("res-energy").textContent = `${totalNameplateKwh.toFixed(1)} kWh`;
    document.getElementById("res-usable").textContent = `${totalUsableKwh.toFixed(1)} kWh`;
    document.getElementById("res-savings").textContent = `$${Math.round(annualSavingsUsd).toLocaleString()} / yr`;
    document.getElementById("res-payback").textContent = `${paybackYears.toFixed(1)} yrs (Est. Landed)`;
    document.getElementById("res-container").textContent = `${containers20gp} × 20GP DG (${(totalWeightKg / 1000).toFixed(1)} t)`;
    document.getElementById("res-fill-label").textContent = `Active 20GP UN3480 Container Bay Utilization: ${lastContainerFill}% (${model.per20gp} max units/20GP)`;
    document.getElementById("res-fill-bar").style.width = `${lastContainerFill}%`;

    const draft = {
      model: model.name,
      sku: model.sku,
      units,
      totalKwh: Number(totalNameplateKwh.toFixed(1)),
      totalKw: Number(totalPowerKw.toFixed(0)),
      containers20gp,
      totalWeightKg,
      loadKw,
      durationH
    };
    form.dataset.draft = JSON.stringify(draft);
  }

  [loadEl, hoursEl, spreadEl, cyclesEl, scenarioEl].forEach((el) => {
    el.addEventListener("input", recompute);
    el.addEventListener("change", recompute);
  });

  const transferBtn = document.getElementById("btn-transfer-rfq");
  if (transferBtn) {
    transferBtn.addEventListener("click", () => {
      try {
        sessionStorage.setItem(BOM_DRAFT_KEY, form.dataset.draft || "");
      } catch {}
      window.location.href = withBase("/rfq/?from=calculator");
    });
  }

  recompute();
}

// 2. Interactive Inverter BMS Protocol Filter
function initInverterFilter() {
  const searchInput = document.getElementById("inverter-search");
  const filterBtns = document.querySelectorAll("[data-inv-filter]");
  const rows = document.querySelectorAll("#inverter-tbody tr");
  if (!rows.length) return;

  let activeTopo = "ALL";
  function apply() {
    const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
    let visibleCount = 0;
    rows.forEach((tr) => {
      const text = tr.textContent.toLowerCase();
      const topo = tr.dataset.topo || "";
      const matchTopo = activeTopo === "ALL" || topo.includes(activeTopo);
      const matchQuery = !q || text.includes(q);
      const show = matchTopo && matchQuery;
      tr.style.display = show ? "" : "none";
      if (show) visibleCount++;
    });
    const counter = document.getElementById("inverter-count");
    if (counter) counter.textContent = `Showing ${visibleCount} verified inverter integrations`;
  }

  if (searchInput) searchInput.addEventListener("input", apply);
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeTopo = btn.dataset.invFilter;
      apply();
    });
  });
}

// 3. Compliance Region Filter
function initComplianceFilter() {
  const btns = document.querySelectorAll("[data-region-filter]");
  const rows = document.querySelectorAll("#compliance-tbody tr");
  if (!btns.length || !rows.length) return;

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      btns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const region = btn.dataset.regionFilter;
      rows.forEach((tr) => {
        const regions = tr.dataset.regions || "";
        tr.style.display = region === "ALL" || regions.includes(region) ? "" : "none";
      });
    });
  });
}

// 4. Side-by-Side Product Spec Compare Drawer
function initProductCompare() {
  const checkboxes = document.querySelectorAll(".js-compare-check");
  const bar = document.getElementById("compare-bar");
  const countEl = document.getElementById("compare-count");
  const openBtn = document.getElementById("btn-open-compare");
  const clearBtn = document.getElementById("btn-clear-compare");
  const modal = document.getElementById("compare-modal");
  const closeBtn = document.getElementById("btn-close-compare");
  const tableContainer = document.getElementById("compare-table-container");
  if (!checkboxes.length || !bar || !modal) return;

  const catalogJson = document.getElementById("products-json-data");
  const products = catalogJson ? JSON.parse(catalogJson.textContent) : [];

  function getSelected() {
    return Array.from(checkboxes)
      .filter((c) => c.checked)
      .map((c) => c.value);
  }

  function syncBar() {
    const sel = getSelected();
    if (sel.length >= 2) {
      bar.classList.add("visible");
      countEl.textContent = `${sel.length} Models Selected for Engineering Comparison`;
    } else {
      bar.classList.remove("visible");
    }
  }

  checkboxes.forEach((c) => c.addEventListener("change", syncBar));
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      checkboxes.forEach((c) => (c.checked = false));
      syncBar();
    });
  }
  if (openBtn) {
    openBtn.addEventListener("click", () => {
      const sel = products.filter((p) => getSelected().includes(p.slug));
      if (sel.length < 2) return;
      const rows = [
        ["SKU", (p) => p.sku],
        ["Architecture", (p) => p.category],
        ["Voltage Class", (p) => p.voltageClass],
        ["Nominal Energy", (p) => `${p.keyMetrics.nominalEnergyKwh} kWh`],
        ["Rated Output Power", (p) => `${p.keyMetrics.ratedPowerKw} kW (${p.keyMetrics.cRate})`],
        ["Round-Trip Efficiency", (p) => `${p.keyMetrics.rtePercent}%`],
        ["LFP Cell Spec", (p) => p.keyMetrics.cellSpec],
        ["Thermal Management", (p) => p.keyMetrics.cooling],
        ["Cycle Life", (p) => p.keyMetrics.cycleLife],
        ["Ingress Protection", (p) => p.keyMetrics.ipRating],
        ["Dimensions & Weight", (p) => `${p.keyMetrics.dimensionsMm} · ${p.keyMetrics.weightKg} kg`],
        ["20GP DG Container Load", (p) => `${p.keyMetrics.unitsPer20GP} Units / 20GP (${p.shipping20GP.totalEnergyKwh} kWh)`],
        ["Core Certifications", (p) => p.certifications.join(", ")]
      ];
      const ths = `<th>Specification</th>` + sel.map((p) => `<th>${p.name}</th>`).join("");
      const trs = rows
        .map(([label, fn]) => `<tr><td><strong>${label}</strong></td>${sel.map((p) => `<td>${fn(p)}</td>`).join("")}</tr>`)
        .join("");
      tableContainer.innerHTML = `<div class="table-wrap"><table><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
      modal.classList.add("visible");
    });
  }
  if (closeBtn) closeBtn.addEventListener("click", () => modal.classList.remove("visible"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("visible");
  });
}

// 5. Safety Layer Interactive Highlight
function initSafetyCards() {
  const cards = document.querySelectorAll(".safety-card");
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      cards.forEach((c) => c.classList.remove("active"));
      card.classList.add("active");
    });
  });
}

// 6. Conditional B2B Qualification & RFQ Form
function scoreLeadClient(payload) {
  let score = 45;
  const freeDomains = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "qq.com", "163.com", "icloud.com"];
  const domain = (payload.email.split("@")[1] || "").toLowerCase();
  if (domain && !freeDomains.includes(domain)) score += 20;
  if (payload.capacity_tier.includes("1–5 MWh") || payload.capacity_tier.includes("Annual")) score += 25;
  else if (payload.capacity_tier.includes("250 kWh")) score += 18;
  else score += 10;
  if (payload.destination_port && payload.destination_port.length > 2) score += 5;
  if (payload.inverter_brand && payload.inverter_brand !== "Undecided") score += 5;
  const capped = Math.min(99, score);
  const tier = capped >= 80 ? "A+ Priority EPC/Distributor" : capped >= 65 ? "A Qualified B2B" : "B Standard Commercial";
  return { score: capped, tier };
}

function initRfqForm() {
  const form = document.getElementById("b2b-rfq-form");
  if (!form) return;

  const roleSelect = document.getElementById("rfq-role");
  const retailAlert = document.getElementById("retail-block-alert");
  const submitBtn = document.getElementById("rfq-submit-btn");
  const successBox = document.getElementById("rfq-success-box");

  // Pre-fill from calculator or URL query
  try {
    const sp = new URLSearchParams(window.location.search);
    const modelParam = sp.get("model");
    if (modelParam) {
      const modelEl = document.getElementById("rfq-model");
      if (modelEl) modelEl.value = modelParam;
    }
    const rawDraft = sessionStorage.getItem(BOM_DRAFT_KEY);
    if (rawDraft) {
      const d = JSON.parse(rawDraft);
      const modelEl = document.getElementById("rfq-model");
      const notesEl = document.getElementById("rfq-notes");
      const banner = document.getElementById("rfq-bom-imported");
      if (modelEl && d.model) modelEl.value = d.model;
      if (notesEl) {
        notesEl.value = `[Auto-Imported Sizing BOM] ${d.units} × ${d.model} (${d.sku}) | Total: ${d.totalKw} kW / ${d.totalKwh} kWh | Est. Shipping: ${d.containers20gp} × 20GP DG (${d.totalWeightKg} kg) for ${d.loadKw} kW × ${d.durationH}h load.\n`;
      }
      if (banner) {
        banner.style.display = "block";
        banner.textContent = `✓ Imported Calculator BOM: ${d.units} × ${d.model} (${d.totalKwh} kWh / ${d.containers20gp} × 20GP DG)`;
      }
    }
  } catch {}

  roleSelect.addEventListener("change", () => {
    const isRetail = roleSelect.value === "retail_homeowner";
    retailAlert.classList.toggle("visible", isRetail);
    submitBtn.disabled = isRetail;
    submitBtn.style.opacity = isRetail ? "0.45" : "1";
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (roleSelect.value === "retail_homeowner") return;

    const fd = new FormData(form);
    const attribution = getAttributionPayload();
    const payload = {
      buyer_role: fd.get("buyer_role"),
      company: (fd.get("company") || "").toString().trim(),
      contact_name: (fd.get("contact_name") || "").toString().trim(),
      email: (fd.get("email") || "").toString().trim(),
      phone_whatsapp: (fd.get("phone_whatsapp") || "").toString().trim(),
      country: (fd.get("country") || "").toString().trim(),
      destination_port: (fd.get("destination_port") || "").toString().trim(),
      primary_model: fd.get("primary_model"),
      capacity_tier: fd.get("capacity_tier"),
      grid_standard: fd.get("grid_standard"),
      inverter_brand: fd.get("inverter_brand"),
      incoterms: fd.get("incoterms"),
      notes: (fd.get("notes") || "").toString().trim(),
      attribution
    };

    submitBtn.disabled = true;
    submitBtn.textContent = "Validating & Assigning Engineering Desk...";

    let refId = `VA-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${Math.floor(100000 + Math.random() * 900000)}`;
    let storageMode = "SQLite API Server";
    let leadEval = scoreLeadClient(payload);

    try {
      const resp = await fetch(withBase("/api/rfq"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (resp.ok) {
        const data = await resp.json();
        refId = data.reference || refId;
        if (data.lead_tier) leadEval = { score: data.lead_score, tier: data.lead_tier };
      } else {
        throw new Error("Static host fallback");
      }
    } catch {
      storageMode = "Browser LocalDB (Static Preview Mode)";
      const existing = JSON.parse(localStorage.getItem(LOCAL_LEADS_KEY) || "[]");
      existing.unshift({
        id: existing.length + 101,
        reference: refId,
        created_at: new Date().toISOString(),
        lead_score: leadEval.score,
        lead_tier: leadEval.tier,
        ...payload
      });
      localStorage.setItem(LOCAL_LEADS_KEY, JSON.stringify(existing));
    }

    const ft = attribution.first_touch;
    const ftSummary = ft ? `${ft.channel}${ft.utm_source ? " / " + ft.utm_source : ""} (Landing: ${ft.landing_page})` : "Direct";

    successBox.innerHTML = `
      <div style="font-family:var(--font-mono);font-size:13px;font-weight:700;margin-bottom:6px;">
        ✓ B2B ENGINEERING RFQ REGISTERED · REF: ${refId}
      </div>
      <div style="font-size:13.5px;color:#d1fae5;margin-bottom:10px;">
        Qualification Score: <strong>${leadEval.score}/100 (${leadEval.tier})</strong> · Saved via <strong>${storageMode}</strong>.<br>
        90-Day First-Touch Attribution Captured: <code>${ftSummary}</code>
      </div>
      <a class="btn btn-sm btn-cyan" href="${withBase("/admin-demo/")}">Inspect Lead in Attribution Pipeline Console →</a>
    `;
    successBox.classList.add("visible");
    submitBtn.textContent = "RFQ Submitted ✓";
  });
}

// 7. Admin Attribution & Lead Pipeline Console (/admin-demo/)
async function initAdminConsole() {
  const tbody = document.getElementById("admin-leads-tbody");
  if (!tbody) return;

  const seedLeads = [
    {
      reference: "VA-20261224-884120",
      created_at: "2026-12-24T14:22:00Z",
      company: "RheinSolar EPC GmbH",
      contact_name: "Markus Weber",
      email: "m.weber@rheinsolar-epc.de",
      country: "Germany",
      destination_port: "Hamburg",
      buyer_role: "epc_contractor",
      primary_model: "VA-Stack 260L",
      capacity_tier: "1–5 MWh (4–18 Cabinets)",
      lead_score: 94,
      lead_tier: "A+ Priority EPC/Distributor",
      attribution: {
        first_touch: { channel: "AI Search (GEO)", utm_source: "chatgpt.com", landing_page: "/insights/liquid-cooled-vs-air-cooled-ci-bess-roi/" },
        page_trail: ["/insights/liquid-cooled-vs-air-cooled-ci-bess-roi/", "/products/va-stack-260l/", "/compliance/", "/rfq/"]
      }
    },
    {
      reference: "VA-20261225-519044",
      created_at: "2026-12-25T09:40:00Z",
      company: "Highveld Energy Wholesale Pty",
      contact_name: "sipho.nkosi",
      email: "procurement@highveldsolar.co.za",
      country: "South Africa",
      destination_port: "Durban",
      buyer_role: "distributor",
      primary_model: "VA-Rack LV512",
      capacity_tier: "250 kWh – 1 MWh (1 × 20GP Container)",
      lead_score: 88,
      lead_tier: "A+ Priority EPC/Distributor",
      attribution: {
        first_touch: { channel: "Organic Search (SEO)", utm_source: "google", landing_page: "/insights/first-container-bess-distributor-stocking-guide/" },
        page_trail: ["/insights/first-container-bess-distributor-stocking-guide/", "/products/va-rack-lv512/", "/rfq/"]
      }
    },
    {
      reference: "VA-20261226-302918",
      created_at: "2026-12-26T03:15:00Z",
      company: "Andes Microgrid SpA",
      contact_name: "Diego Morales",
      email: "dmorales@andesmicrogrid.cl",
      country: "Chile",
      destination_port: "San Antonio",
      buyer_role: "epc_contractor",
      primary_model: "VA-Cube HV143",
      capacity_tier: "250 kWh – 1 MWh (1 × 20GP Container)",
      lead_score: 83,
      lead_tier: "A+ Priority EPC/Distributor",
      attribution: {
        first_touch: { channel: "Paid B2B Ads", utm_source: "linkedin_b2b", landing_page: "/?utm_source=linkedin_b2b&utm_medium=cpc" },
        page_trail: ["/", "/products/va-cube-hv143/", "/rfq/"]
      }
    }
  ];

  let leads = [];
  let modeLabel = "Live Node.js + SQLite Database (/api/admin/leads)";
  try {
    const resp = await fetch(withBase("/api/admin/leads"));
    if (!resp.ok) throw new Error("No API");
    const data = await resp.json();
    leads = data.leads || [];
  } catch {
    modeLabel = "Static Preview Mode (Browser LocalDB + 3 Seeded Benchmark Records)";
    const local = JSON.parse(localStorage.getItem(LOCAL_LEADS_KEY) || "[]");
    leads = [...local, ...seedLeads];
  }

  const badgeEl = document.getElementById("admin-mode-badge");
  if (badgeEl) badgeEl.textContent = modeLabel;

  const totalEl = document.getElementById("kpi-total-leads");
  const aPlusEl = document.getElementById("kpi-aplus-leads");
  const geoSeoEl = document.getElementById("kpi-geoseo-leads");
  if (totalEl) totalEl.textContent = String(leads.length);
  if (aPlusEl) aPlusEl.textContent = String(leads.filter((l) => (l.lead_score || 0) >= 80).length);
  if (geoSeoEl) {
    const inbound = leads.filter((l) => {
      const ch = l.attribution?.first_touch?.channel || l.first_touch_channel || "";
      return ch.includes("GEO") || ch.includes("SEO");
    }).length;
    geoSeoEl.textContent = `${inbound} (${leads.length ? Math.round((inbound / leads.length) * 100) : 0}%)`;
  }

  tbody.innerHTML = leads
    .map((l) => {
      const ft = l.attribution?.first_touch || {};
      const ch = ft.channel || l.first_touch_channel || "Direct";
      const landing = ft.landing_page || l.first_touch_landing || "/";
      const trail = l.attribution?.page_trail || (l.page_trail ? JSON.parse(l.page_trail) : []);
      return `
        <tr>
          <td><code style="color:var(--cyan)">${escapeHtml(l.reference)}</code><br><span style="font-size:11px;color:var(--text-dim)">${escapeHtml((l.created_at || "").slice(0, 16).replace("T", " "))}</span></td>
          <td><strong>${escapeHtml(l.company)}</strong><br><span style="font-size:12px;color:var(--text-muted)">${escapeHtml(l.contact_name)} · ${escapeHtml(l.email)}</span></td>
          <td>${escapeHtml(l.country)}<br><span style="font-size:11.5px;color:var(--text-muted)">Port: ${escapeHtml(l.destination_port || "-")}</span></td>
          <td><strong>${escapeHtml(l.primary_model)}</strong><br><span style="font-size:11.5px;color:var(--text-muted)">${escapeHtml(l.capacity_tier)}</span></td>
          <td><span class="badge badge-emerald">${Number(l.lead_score || 75)}/100</span><br><span style="font-size:11px;color:var(--text-muted)">${escapeHtml(l.lead_tier || "")}</span></td>
          <td><span class="badge">${escapeHtml(ch)}</span><br><code style="font-size:11px;color:var(--text-muted)">${escapeHtml(landing)}</code><br><span style="font-size:11px;color:var(--text-dim)">Depth: ${trail.length || 1} pages</span></td>
        </tr>
      `;
    })
    .join("");

  const exportBtn = document.getElementById("btn-export-csv");
  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      const headers = ["Reference", "CreatedAt", "Company", "Contact", "Email", "Country", "Port", "Model", "CapacityTier", "LeadScore", "FirstTouchChannel", "FirstTouchLanding"];
      const csvRows = [headers.join(",")];
      leads.forEach((l) => {
        const ft = l.attribution?.first_touch || {};
        const vals = [
          l.reference,
          l.created_at,
          l.company,
          l.contact_name,
          l.email,
          l.country,
          l.destination_port || "",
          l.primary_model,
          l.capacity_tier,
          l.lead_score,
          ft.channel || l.first_touch_channel || "Direct",
          ft.landing_page || l.first_touch_landing || "/"
        ].map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`);
        csvRows.push(vals.join(","));
      });
      const blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `voltarc_b2b_leads_${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

document.addEventListener("DOMContentLoaded", () => {
  initAttribution();
  initCalculator();
  initInverterFilter();
  initComplianceFilter();
  initProductCompare();
  initSafetyCards();
  initRfqForm();
  initAdminConsole();
});
