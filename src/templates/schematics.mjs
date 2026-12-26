export function renderHeroCabinetSvg() {
  return `
  <svg viewBox="0 0 520 360" width="100%" height="auto" role="img" aria-label="VA-Stack 260L Liquid-Cooled C&I BESS Cutaway Architecture" style="display:block;">
    <defs>
      <linearGradient id="cabBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#132036"/>
        <stop offset="100%" stop-color="#09111e"/>
      </linearGradient>
      <linearGradient id="coolantFlow" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#06b6d4"/>
        <stop offset="100%" stop-color="#10b981"/>
      </linearGradient>
    </defs>

    <!-- Background Grid -->
    <rect x="4" y="4" width="512" height="352" rx="10" fill="url(#cabBg)" stroke="#1e3a5f" stroke-width="1.5"/>
    <g stroke="rgba(148,163,184,0.08)" stroke-width="1">
      <line x1="0" y1="72" x2="520" y2="72"/>
      <line x1="0" y1="144" x2="520" y2="144"/>
      <line x1="0" y1="216" x2="520" y2="216"/>
      <line x1="0" y1="288" x2="520" y2="288"/>
      <line x1="130" y1="0" x2="130" y2="360"/>
      <line x1="260" y1="0" x2="260" y2="360"/>
      <line x1="390" y1="0" x2="390" y2="360"/>
    </g>

    <!-- Top Explosion Vent & Fire Suppression -->
    <rect x="38" y="24" width="248" height="24" rx="4" fill="#1e160c" stroke="#f59e0b" stroke-width="1.2"/>
    <text x="50" y="40" fill="#fbbf24" font-family="monospace" font-size="10.5" font-weight="bold">L4 · TOP DEFLAGRATION VENT + AEROSOL / FK-5-1-12</text>

    <!-- Left Bay: 5 Liquid-Cooled 314Ah LFP Packs -->
    <rect x="38" y="56" width="248" height="262" rx="6" fill="#0b1526" stroke="#22d3ee" stroke-width="1.4"/>
    <text x="50" y="75" fill="#22d3ee" font-family="monospace" font-size="10.5">DC BAY · 5 × 52.2kWh IP67 LFP PACKS (1P260S)</text>

    ${[0, 1, 2, 3, 4].map((idx) => {
      const y = 86 + idx * 44;
      return `
        <g>
          <rect x="50" y="${y}" width="210" height="34" rx="4" fill="#13233d" stroke="#334155" stroke-width="1"/>
          <rect x="50" y="${y + 28}" width="210" height="6" rx="2" fill="url(#coolantFlow)" opacity="0.85"/>
          <text x="60" y="${y + 16}" fill="#e2e8f0" font-family="monospace" font-size="10">PACK 0${idx + 1} · 314Ah LFP · 166.4V</text>
          <text x="208" y="${y + 16}" fill="#34d399" font-family="monospace" font-size="10">25.${(idx % 3) + 1}°C</text>
        </g>
      `;
    }).join("")}

    <!-- Liquid Coolant Manifold Pipe -->
    <path d="M 268 102 L 306 102 L 306 278 L 268 278" fill="none" stroke="#22d3ee" stroke-width="3" stroke-dasharray="5,3"/>

    <!-- Right Bay Top: 125kW SiC Bidirectional PCS -->
    <rect x="312" y="56" width="174" height="108" rx="6" fill="#0f1d33" stroke="#38bdf8" stroke-width="1.3"/>
    <text x="324" y="76" fill="#38bdf8" font-family="monospace" font-size="10.5" font-weight="bold">3-LEVEL SiC PCS (125 kW)</text>
    <text x="324" y="96" fill="#cbd5e1" font-family="monospace" font-size="10">• Max Eff: 98.6% / RTE 90.8%</text>
    <text x="324" y="114" fill="#cbd5e1" font-family="monospace" font-size="10">• 400Vac 3P4W · 50/60Hz</text>
    <text x="324" y="132" fill="#cbd5e1" font-family="monospace" font-size="10">• &lt;20ms Grid-Forming</text>
    <rect x="324" y="142" width="148" height="12" rx="3" fill="rgba(16,185,129,0.16)"/>
    <text x="330" y="151" fill="#34d399" font-family="monospace" font-size="9.5">EN 50549-1 / IEC 62477</text>

    <!-- Right Bay Middle: EdgeEMS & High-Voltage BCU -->
    <rect x="312" y="174" width="174" height="68" rx="6" fill="#0f1d33" stroke="#94a3b8" stroke-width="1.1"/>
    <text x="324" y="194" fill="#f8fafc" font-family="monospace" font-size="10.5" font-weight="bold">EdgeEMS + L3 BCU</text>
    <text x="324" y="212" fill="#94a3b8" font-family="monospace" font-size="9.8">5ms DC Solid-State Cutoff</text>
    <text x="324" y="228" fill="#94a3b8" font-family="monospace" font-size="9.8">Modbus TCP / IEC 61850</text>

    <!-- Right Bay Bottom: Smart Chiller Unit -->
    <rect x="312" y="252" width="174" height="66" rx="6" fill="#091e26" stroke="#10b981" stroke-width="1.3"/>
    <text x="324" y="272" fill="#34d399" font-family="monospace" font-size="10.5" font-weight="bold">AI SMART CHILLER</text>
    <text x="324" y="290" fill="#a7f3d0" font-family="monospace" font-size="10">Cell ΔT ≤ 1.8°C · -33% Aux</text>
    <text x="324" y="306" fill="#6ee7b7" font-family="monospace" font-size="9.5">50% Glycol Closed Loop</text>

    <!-- Forklift Base Pockets -->
    <rect x="38" y="324" width="448" height="16" rx="3" fill="#1e293b"/>
    <rect x="90" y="327" width="54" height="10" rx="2" fill="#070b12" stroke="#64748b"/>
    <rect x="376" y="327" width="54" height="10" rx="2" fill="#070b12" stroke="#64748b"/>
    <text x="176" y="335" fill="#94a3b8" font-family="monospace" font-size="9.5">IP55 / C4 BASE · 2,680 KG · 3 UNITS / 20GP</text>
  </svg>`;
}

export function renderProductTopologySvg(product) {
  const isLv = product.slug.includes("lv512");
  const isHvRack = product.slug.includes("hv143");
  const title = isLv
    ? "19-INCH 3U LV PARALLEL TOPOLOGY (1–16 MODULES · 51.2VDC CAN/RS485)"
    : isHvRack
      ? "14S HIGH-VOLTAGE SLIDE-IN RACK TOPOLOGY (716.8VDC + HV BCU)"
      : "ALL-IN-ONE AC-BLOCK LIQUID/HYBRID TOPOLOGY (DC PACKS + BCU + PCS + EMS)";

  return `
  <svg viewBox="0 0 760 175" width="100%" height="auto" role="img" aria-label="${product.name} System Topology" style="display:block;background:#0a111d;border:1px solid rgba(34,211,238,0.28);border-radius:10px;padding:8px;">
    <text x="20" y="26" fill="#22d3ee" font-family="monospace" font-size="11.5" font-weight="bold">${title}</text>
    <rect x="20" y="46" width="195" height="104" rx="7" fill="#111d32" stroke="#22d3ee"/>
    <text x="34" y="72" fill="#f8fafc" font-family="monospace" font-size="12" font-weight="bold">LFP BATTERY ARRAY</text>
    <text x="34" y="94" fill="#94a3b8" font-family="monospace" font-size="10.5">${product.keyMetrics.cellSpec}</text>
    <text x="34" y="114" fill="#34d399" font-family="monospace" font-size="10.5">Nominal: ${product.keyMetrics.nominalEnergyKwh} kWh</text>
    <text x="34" y="134" fill="#cbd5e1" font-family="monospace" font-size="10">${product.keyMetrics.cooling.slice(0, 28)}</text>

    <line x1="215" y1="98" x2="275" y2="98" stroke="#22d3ee" stroke-width="2.5"/>
    <polygon points="275,98 267,93 267,103" fill="#22d3ee"/>

    <rect x="278" y="46" width="205" height="104" rx="7" fill="#111d32" stroke="#f59e0b"/>
    <text x="292" y="72" fill="#fbbf24" font-family="monospace" font-size="12" font-weight="bold">BMS &amp; DC PROTECTION</text>
    <text x="292" y="94" fill="#cbd5e1" font-family="monospace" font-size="10.5">Pre-Charge + Dual Contactor</text>
    <text x="292" y="114" fill="#cbd5e1" font-family="monospace" font-size="10.5">CAN 2.0B / Modbus TCP/RTU</text>
    <text x="292" y="134" fill="#34d399" font-family="monospace" font-size="10">IEC 62619 + UL 9540A Verified</text>

    <line x1="483" y1="98" x2="543" y2="98" stroke="#10b981" stroke-width="2.5"/>
    <polygon points="543,98 535,93 535,103" fill="#10b981"/>

    <rect x="546" y="46" width="194" height="104" rx="7" fill="#111d32" stroke="#10b981"/>
    <text x="560" y="72" fill="#6ee7b7" font-family="monospace" font-size="12" font-weight="bold">${isLv || isHvRack ? "HYBRID PCS HANDSHAKE" : "INTEGRATED AC GRID PORT"}</text>
    <text x="560" y="94" fill="#cbd5e1" font-family="monospace" font-size="10.5">Rated: ${product.keyMetrics.ratedPowerKw} kW (${product.keyMetrics.cRate})</text>
    <text x="560" y="114" fill="#cbd5e1" font-family="monospace" font-size="10.5">RTE: ${product.keyMetrics.rtePercent}%</text>
    <text x="560" y="134" fill="#94a3b8" font-family="monospace" font-size="10">${product.keyMetrics.unitsPer20GP} Units / 20GP UN3480</text>
  </svg>`;
}
