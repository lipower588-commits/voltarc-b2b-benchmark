export const SITE = {
  brand: "VOLTARC",
  legalName: "VoltArc Energy Systems Co., Ltd.",
  tagline: "Industrial Liquid-Cooled & Modular LiFePO4 Energy Storage",
  domain: "https://lipower588-commits.github.io/voltarc-b2b-benchmark",
  b2bNotice: "WHOLESALE, EPC & DISTRIBUTOR SUPPLY ONLY · NO SINGLE-UNIT RESIDENTIAL DIY RETAIL",
  email: "epc-desk@voltarc-energy.example",
  phone: "+86 755 8690 4210",
  whatsappDisplay: "+86 138 0013 8000 (B2B Engineering Desk)",
  headquarters: "Building C4, Guangming Smart Energy Industrial Park, Shenzhen, China",
  shippingPorts: ["FOB Shenzhen (Yantian / Shekou)", "FOB Ningbo-Zhoushan", "CIF Rotterdam / Hamburg / Valencia / Durban / Santos"],
  responseSla: "< 4 Business Hours (BOM + Single-Line Diagram + Container Loading Plan)",
  heroStats: [
    { value: "91.2%", label: "Peak AC-AC Round-Trip Efficiency", note: "3-Level SiC PCS + AI Liquid Thermal Loop" },
    { value: "< 1.8°C", label: "Pack-to-Pack Cell Temp Delta", note: "Dual-Channel Micro-Plate Coolant Architecture" },
    { value: "6,500–8,000", label: "Verified Cycle Life @ 90% DoD", note: "314Ah / 280Ah / 100Ah Automotive-Grade LFP" },
    { value: "UN3480", label: "Class 9 DG Export Ready", note: "UN38.3 Rev.7, UL 9540A, IEC 62619, EN 50549" }
  ],
  safetyLayers: [
    {
      level: "L1 · Cell & Chemistry",
      title: "Automotive-Grade Prismatic LFP + Early EIS Gas/Voltage Anomaly Sensing",
      metric: "15+ Fault Signatures Tracked in Real Time",
      detail: "Uses Tier-1 314Ah / 280Ah prismatic LiFePO4 cells with ceramic-coated separators and aerogel inter-cell thermal pads (thermal conductivity ≤ 0.018 W/m·K), blocking cell-to-cell thermal propagation."
    },
    {
      level: "L2 · Pack Enclosure",
      title: "IP65 Positive-Pressure Oxygen Barrier + 6-Side Dielectric Insulation",
      metric: "1,500 Vdc Withstand · < 1.8°C Cell ΔT",
      detail: "Sealed die-cast aluminum liquid-cooled pack tray isolates internal busbars from condensation, salt mist (C4/C5 optional), and oxygen ingress, paired with pack-level fuse & active balancing."
    },
    {
      level: "L3 · Rack & Electrical Link",
      title: "3-Stage Overcurrent Interrupt + 5 ms Solid-State DC Fault Isolation",
      metric: "≤ 5 ms Fault Cutoff · Eliminates Barrel Effect",
      detail: "Cluster-level BMS + string DC management eliminates state-of-charge mismatch across racks (+2.1% lifetime usable energy) and disconnects short-circuit branches before arc escalation."
    },
    {
      level: "L4 · Cabinet & Site Fire Defense",
      title: "Directional Gas Exhaust + Dual Gas/Smoke/Temp Sensors + Perfluorohexanone / Aerosol + Top Deflagration Vent",
      metric: "NFPA 855 & UL 9540A Tested Architecture",
      detail: "Combustible off-gas is vented upward via an L-duct away from personnel doors; dual-trigger aerosol/FK-5-1-12 suppression and dry-pipe water mist flange protect adjacent C&I assets."
    }
  ],
  scenarios: [
    {
      id: "ci-peak-shaving",
      sector: "Manufacturing & Cold-Chain",
      title: "C&I Peak Shaving & Demand-Charge Arbitrage",
      recommended: "1–8 × VA-Stack 260L (261 kWh – 2.08 MWh)",
      kpi: "2.8 – 4.1 yr Typical Payback (@ $0.18/kWh Peak-Valley Spread)",
      summary: "Discharges during high-tariff utility windows and suppresses 15-minute kVA demand spikes for injection molding plants, cold-storage logistics hubs, and textile mills."
    },
    {
      id: "pv-bess-microgrid",
      sector: "Mining, Agri & Weak-Grid Regions",
      title: "Solar + BESS + Diesel Hybrid Microgrid (Grid-Forming)",
      recommended: "VA-Stack 215H or VA-Cube HV143 + Hybrid PCS",
      kpi: "45%–70% Diesel Fuel Reduction · < 20 ms Off-Grid Switchover",
      summary: "Grid-forming black-start capability stabilizes weak rural feeders and synchronizes with existing Cummins/CAT diesel gensets across Africa, LATAM, and Southeast Asia."
    },
    {
      id: "ev-fast-charging",
      sector: "Highway & Fleet Depots",
      title: "DC Fast-Charging Buffer Without Transformer Upgrade",
      recommended: "1–4 × VA-Stack 260L (125 kW – 500 kW Boost)",
      kpi: "Avoids 6–14 Month Utility Grid Transformer Capex",
      summary: "Delivers 250 kW–500 kW burst power for commercial EV charging plazas on constrained 100 kVA–200 kVA distribution feeders via dynamic EMS load capping."
    },
    {
      id: "distributor-stocking",
      sector: "Regional Solar Wholesale",
      title: "High-Turn Distributor Container Stocking (Light C&I + Commercial Backup)",
      recommended: "Mixed 20GP: VA-Rack LV512 + VA-Cube HV143",
      kpi: "Plug-and-Play CAN Handshake with Deye / Victron / Solis / SMA",
      summary: "Fast-moving 19-inch 5.12 kWh LV blades paired with 143 kWh HV commercial racks let regional wholesalers serve installers from 15 kWh shops up to 500 kWh clinics."
    }
  ],
  partnerSteps: [
    {
      step: "01",
      title: "Engineering Brief & Grid Check",
      desc: "Submit load profile, grid voltage/frequency (e.g., 400V 50Hz / 480V 60Hz), target inverter brand, and destination port."
    },
    {
      step: "02",
      title: "SLD, Sizing & Compliance Package",
      desc: "Receive Single-Line Diagram (SLD), thermal LCOS simulation, UN38.3/IEC/UL certificate dossier, and 20GP DG loading plan within 4 business hours."
    },
    {
      step: "03",
      title: "Pilot Witness Test / Sample Rack",
      desc: "Factory FAT video witness or 1-unit pilot deployment with CAN/Modbus protocol pre-commissioning against your chosen PCS/inverter."
    },
    {
      step: "04",
      title: "Container Dispatch & Regional Spare Pool",
      desc: "Class 9 DG maritime booking (≤30% transit SoC per IMDG), spare BMS/contactor kit included in first container, and 12h remote EMS engineering support."
    }
  ]
};
