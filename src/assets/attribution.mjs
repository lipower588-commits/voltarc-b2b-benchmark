// 90-Day First-Touch & Multi-Touch B2B Attribution + AI Search (GEO) Detector
const FT_KEY = "voltarc_b2b_ft_v1";
const LT_KEY = "voltarc_b2b_lt_v1";
const TRAIL_KEY = "voltarc_b2b_trail_v1";
const NINETY_DAYS_MS = 90 * 24 * 60 * 60 * 1000;

function classifyChannel(params, referrer) {
  const src = (params.utm_source || "").toLowerCase();
  const med = (params.utm_medium || "").toLowerCase();
  const ref = (referrer || "").toLowerCase();

  const aiHosts = ["chatgpt.com", "openai.com", "perplexity.ai", "claude.ai", "gemini.google.com", "copilot.microsoft.com"];
  if (med === "geo" || med === "ai" || aiHosts.some((h) => src.includes(h.split(".")[0]) || ref.includes(h))) {
    return "AI Search (GEO)";
  }
  if (params.gclid || params.fbclid || ["cpc", "ppc", "paid", "paid_social", "b2b_ads"].includes(med)) {
    return "Paid B2B Ads";
  }
  if (med === "email" || med === "outreach" || src.includes("outreach")) {
    return "B2B Cold Outreach";
  }
  const searchHosts = ["google.", "bing.com", "yandex.", "duckduckgo.com", "yahoo.com"];
  if (med === "organic" || searchHosts.some((h) => ref.includes(h))) {
    return "Organic Search (SEO)";
  }
  if (ref && !ref.includes(location.hostname)) {
    return "External Referral";
  }
  return "Direct / Bookmark";
}

function parseTouch() {
  const sp = new URLSearchParams(window.location.search);
  const params = {};
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"]) {
    if (sp.get(k)) params[k] = sp.get(k);
  }
  const referrer = document.referrer || "";
  return {
    channel: classifyChannel(params, referrer),
    utm_source: params.utm_source || "",
    utm_medium: params.utm_medium || "",
    utm_campaign: params.utm_campaign || "",
    utm_term: params.utm_term || "",
    utm_content: params.utm_content || "",
    referrer: referrer.slice(0, 260),
    landing_page: window.location.pathname + window.location.search,
    timestamp: new Date().toISOString(),
    epoch: Date.now()
  };
}

export function initAttribution() {
  try {
    const current = parseTouch();
    let first = null;
    const rawFirst = localStorage.getItem(FT_KEY);
    if (rawFirst) {
      const parsed = JSON.parse(rawFirst);
      if (parsed && parsed.epoch && Date.now() - parsed.epoch < NINETY_DAYS_MS) {
        first = parsed;
      }
    }
    const hasExplicitCampaign = Boolean(current.utm_source || current.utm_medium);
    if (!first || (first.channel === "Direct / Bookmark" && hasExplicitCampaign)) {
      if (!first) {
        first = current;
        localStorage.setItem(FT_KEY, JSON.stringify(first));
      }
    }
    localStorage.setItem(LT_KEY, JSON.stringify(current));

    const trail = JSON.parse(localStorage.getItem(TRAIL_KEY) || "[]");
    const cleanPath = window.location.pathname;
    if (trail[trail.length - 1] !== cleanPath) {
      trail.push(cleanPath);
      if (trail.length > 10) trail.shift();
      localStorage.setItem(TRAIL_KEY, JSON.stringify(trail));
    }

    const pill = document.getElementById("telemetry-attribution");
    if (pill && first) {
      const srcLabel = first.utm_source ? `${first.channel} (${first.utm_source})` : first.channel;
      pill.textContent = `90d First-Touch: ${srcLabel} · Pages Viewed: ${trail.length}`;
    }
    return { firstTouch: first, lastTouch: current, pageTrail: trail };
  } catch {
    return { firstTouch: null, lastTouch: null, pageTrail: [] };
  }
}

export function getAttributionPayload() {
  try {
    return {
      first_touch: JSON.parse(localStorage.getItem(FT_KEY) || "null"),
      last_touch: JSON.parse(localStorage.getItem(LT_KEY) || "null"),
      page_trail: JSON.parse(localStorage.getItem(TRAIL_KEY) || "[]")
    };
  } catch {
    return { first_touch: null, last_touch: null, page_trail: [] };
  }
}
