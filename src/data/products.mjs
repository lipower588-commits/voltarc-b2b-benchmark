export const PRODUCTS = [
  {
    slug: "va-stack-260l",
    sku: "VA-260L-125K-2H",
    name: "VA-Stack 260L",
    badge: "Flagship All-in-One Liquid-Cooled",
    category: "C&I Liquid-Cooled Cabinet",
    voltageClass: "AC-Block (400Vac 3P4W)",
    headline: "125 kW / 261 kWh All-in-One Liquid-Cooled C&I BESS Cabinet",
    summary: "Pre-integrated 314Ah LFP liquid-cooled battery packs, 125 kW bidirectional PCS, local EMS controller, and NFPA 855 multi-stage fire suppression in a single IP55 outdoor cabinet. Parallel up to 16 units (2.0 MW / 4.17 MWh) without external combiner cabinets.",
    idealFor: ["Factories & Industrial Parks", "EV Fast-Charging Plazas", "Grid Frequency & Peak Arbitrage"],
    keyMetrics: {
      nominalEnergyKwh: 261.2,
      usableEnergyKwh: 245.5,
      ratedPowerKw: 125,
      cRate: "0.5C",
      rtePercent: 90.8,
      cellSpec: "3.2V 314Ah Prismatic LFP (1P260S)",
      cooling: "Smart Chiller Liquid Cooling (ΔT ≤ 1.8°C)",
      cycleLife: "≥ 8,000 Cycles (25°C, 0.5C, 90% DoD, 70% EoL)",
      ipRating: "IP55 Cabinet / IP67 Pack",
      dimensionsMm: "1,380 × 1,420 × 2,350 mm",
      weightKg: 2680,
      unitsPer20GP: 3,
      moqNote: "1 Cabinet (Pilot) / 3 Cabinets per 20GP DG Container"
    },
    dcSpecs: [
      ["Cell Chemistry & Format", "Prismatic LiFePO4 · 3.2 V / 314 Ah Tier-1 Grade-A"],
      ["Pack Configuration", "5 Liquid-Cooled Packs × 1P52S (Total 1P260S)"],
      ["Nominal DC Energy", "261.2 kWh (BOL @ 25°C)"],
      ["DC Operating Voltage Window", "728 Vdc – 936 Vdc (Nominal 832 Vdc)"],
      ["Depth of Discharge (DoD)", "95% Recommended / 100% Capable"],
      ["Thermal Delta Across Cells", "≤ 1.8°C (AI Variable-Speed Coolant Pump, -33% Aux Load)"]
    ],
    acSpecs: [
      ["Integrated PCS Rated Power", "125 kW Continuous / 137.5 kVA Peak (10s)"],
      ["Nominal Grid Voltage", "400 Vac (-15% ~ +10%), 3P4W + PE (480 Vac NA Tap Optional)"],
      ["Grid Frequency", "50 Hz / 60 Hz (±5 Hz Auto-Sensing)"],
      ["Max PCS Efficiency / System RTE", "98.6% Max PCS · ≥ 90.8% AC-to-AC System RTE"],
      ["THDi / Power Factor", "< 1.8% @ Rated Power · PF -1.0 Leading to +1.0 Lagging"],
      ["On/Off-Grid Switchover", "< 20 ms (With External STS Module) · Grid-Forming Black Start"]
    ],
    mechanicalAndSafety: [
      ["Enclosure Dimensions (W × D × H)", "1,380 × 1,420 × 2,350 mm"],
      ["Total Cabinet Weight", "2,680 kg (Forklift Base + Top Crane Lifting Lugs)"],
      ["Ingress & Corrosion Protection", "IP55 Cabinet / IP67 Pack · C4 Standard (C5 Marine Optional)"],
      ["Operating Ambient Temp", "-30°C to +55°C (>45°C Intelligent Derating)"],
      ["Fire Suppression Suite", "CO + H2 + VOC + Smoke/Temp Sensors · Aerosol / FK-5-1-12 + Top Blast Vent + Dry Pipe"],
      ["EMS & SCADA Interfaces", "Ethernet (Modbus TCP, IEC 61850, SunSpec), RS485, 4G Telemetry"]
    ],
    certifications: ["UL 9540A", "IEC 62619", "IEC 62477-1", "EN 50549-1", "UN38.3", "CE-EMC/LVD"],
    shipping20GP: {
      containerType: "20GP Dangerous Goods (IMO Class 9, UN3480)",
      maxUnits: 3,
      totalEnergyKwh: 783.6,
      grossPayloadKg: 8340,
      transitSoc: "≤ 30% SoC Factory Pre-Conditioned per IMDG Special Provision"
    }
  },
  {
    slug: "va-stack-215h",
    sku: "VA-215H-108K-2H",
    name: "VA-Stack 215H",
    badge: "Hybrid-Cooled Smart String",
    category: "C&I Hybrid-Cooled Cabinet",
    voltageClass: "AC-Block (400Vac 3P4W)",
    headline: "108 kW / 215 kWh Hybrid-Cooled Smart String C&I ESS",
    summary: "Engineered with pack-level DC optimization and dual-mode hybrid cooling (liquid cooling under heavy load + natural air heat exchange at idle), cutting standby consumption below 140W and maximizing lifetime usable kWh for commercial campuses and solar+storage microgrids.",
    idealFor: ["Commercial Campuses & Supermarkets", "Cold-Storage & Food Processing", "Solar + Diesel Hybrid Microgrids"],
    keyMetrics: {
      nominalEnergyKwh: 215.0,
      usableEnergyKwh: 204.2,
      ratedPowerKw: 108,
      cRate: "0.5C",
      rtePercent: 91.2,
      cellSpec: "3.2V 280Ah Prismatic LFP (1P240S)",
      cooling: "Smart Hybrid Cooling (Standby ≤ 140 W)",
      cycleLife: "≥ 7,500 Cycles (25°C, 0.5C, 95% DoD, 70% EoL)",
      ipRating: "IP55 Cabinet / IP65 Oxygen-Barrier Pack",
      dimensionsMm: "1,150 × 1,780 × 2,100 mm",
      weightKg: 2540,
      unitsPer20GP: 3,
      moqNote: "1 Cabinet (Pilot) / 3–4 Cabinets per 20GP DG Container"
    },
    dcSpecs: [
      ["Cell Chemistry & Format", "Prismatic LiFePO4 · 3.2 V / 280 Ah Grade-A"],
      ["Pack Configuration", "4 × 53.76 kWh Packs with Pack-Level Bi-Directional Optimizer"],
      ["Nominal DC Energy", "215.0 kWh (0–100% DoD No Barrel-Effect Clipping)"],
      ["DC Operating Voltage Window", "648 Vdc – 864 Vdc"],
      ["Standby Auxiliary Power", "≤ 140 W (Multi-Mode Free Cooling Below 22°C Ambient)"],
      ["Thermal Delta Across Cells", "≤ 2.1°C"]
    ],
    acSpecs: [
      ["Integrated String PCS Power", "108 kW Rated / 155.9 A Rated AC Current"],
      ["Nominal Grid Voltage", "380 / 400 / 415 Vac (3P4W), 50 / 60 Hz"],
      ["Max Cycle Efficiency", "91.2% System RTE"],
      ["Harmonic Distortion", "THDi ≤ 1.5% (On-Grid) · THDu ≤ 2.0% (Off-Grid Linear Load)"],
      ["Short-Circuit Protection", "5-Level AC/DC Overcurrent + 5 ms Rapid Fault Shutdown"],
      ["Parallel Scalability", "1 – 20 Units (215 kWh up to 4.3 MWh)"]
    ],
    mechanicalAndSafety: [
      ["Enclosure Dimensions (W × D × H)", "1,150 × 1,780 × 2,100 mm"],
      ["Total Cabinet Weight", "2,540 kg"],
      ["Pack Safety Structure", "Positive-Pressure Oxygen Barrier + 6-Side Dielectric Insulation"],
      ["Gas & Fire Mitigation", "L-Duct Directional Exhaust + Top Explosion Vent + Aerosol"],
      ["Acoustic Noise @ 1m", "≤ 65 dB(A) Rated Operating Condition"],
      ["Communication", "Dual-Port Ethernet / Single-Mode Optical Fiber (Modbus TCP)"]
    ],
    certifications: ["UL 9540A", "UL 1973", "IEC 62619", "IEC 62040-1", "VDE-AR-E 2510-50", "EN 50549-1", "UN38.3"],
    shipping20GP: {
      containerType: "20GP Dangerous Goods (IMO Class 9, UN3480)",
      maxUnits: 3,
      totalEnergyKwh: 645.0,
      grossPayloadKg: 7890,
      transitSoc: "≤ 30% SoC Factory Pre-Conditioned"
    }
  },
  {
    slug: "va-cube-hv143",
    sku: "VA-HV143-716V",
    name: "VA-Cube HV143",
    badge: "Modular High-Voltage Rack",
    category: "Commercial HV Rack ESS",
    voltageClass: "High-Voltage DC (716.8Vdc)",
    headline: "716.8 V / 143.3 kWh High-Voltage Modular Rack Storage System",
    summary: "14 slide-in 10.24 kWh 3U battery modules plus a High-Voltage BCU control box in a seismic-rated indoor steel rack. Engineered for seamless DC coupling with 50 kW–100 kW commercial hybrid inverters (Deye, Solis, GoodWe, ATESS) where narrow doorways forbid crane-lifted outdoor cabinets.",
    idealFor: ["Indoor Plant Rooms & Basements", "50–500 kW Commercial Hybrid Solar", "Telecom Hubs & Hospital Critical Backup"],
    keyMetrics: {
      nominalEnergyKwh: 143.36,
      usableEnergyKwh: 136.2,
      ratedPowerKw: 100,
      cRate: "0.7C Continuous / 1C Peak",
      rtePercent: 95.8,
      cellSpec: "3.2V 200Ah Prismatic LFP (14 × 51.2V Blades)",
      cooling: "Intelligent Forced-Air Ducted Rack",
      cycleLife: "≥ 6,500 Cycles (25°C, 0.5C, 90% DoD)",
      ipRating: "IP20 Indoor Seismic Rack",
      dimensionsMm: "680 × 820 × 2,150 mm",
      weightKg: 1390,
      unitsPer20GP: 8,
      moqNote: "1 Full Rack (14 Modules + BCU) / 8 Racks per 20GP"
    },
    dcSpecs: [
      ["Module Building Block", "51.2 V / 200 Ah (10.24 kWh per 3U Drawer, 84 kg Dual-Person Lift)"],
      ["Series Configuration per Rack", "8 to 16 Modules Configurable (Standard 14S = 716.8 V / 143.36 kWh)"],
      ["DC Voltage Window (14S)", "627.2 Vdc – 806.4 Vdc"],
      ["Continuous Charge / Discharge", "140 A Continuous (100 kW) / 200 A Peak (15s)"],
      ["DC Round-Trip Efficiency", "≥ 95.8% (@ 0.5C, 25°C)"],
      ["Multi-Rack Parallel", "Up to 12 Racks via Master Combiner BCU (1.72 MWh)"]
    ],
    acSpecs: [
      ["PCS / Inverter Coupling", "External Commercial Hybrid Inverter (50 kW / 80 kW / 100 kW / 250 kW)"],
      ["Pre-Verified Hybrid Brands", "Deye SUN-50/80/100K-SG01HP3, Solis S6-EH3P50K-H, GoodWe ET 50kW, ATESS HPS"],
      ["BMS Handshake Protocols", "CAN 2.0B (500 kbps), Modbus RTU (RS485), Modbus TCP (RJ45)"],
      ["Pre-Charge & Contactor Box", "Integrated HV BCU with Soft Pre-Charge, Hall Sensor & Dual Main Contactors"],
      ["Auto-Addressing", "Daisy-Chain RJ45 Auto Module ID Assignment (Zero Manual Dip Switches)"],
      ["Commissioning Time", "< 25 Minutes per Full Rack (Blind-Mate Front Power Plugs)"]
    ],
    mechanicalAndSafety: [
      ["Rack Footprint (W × D × H)", "680 × 820 × 2,150 mm (Fits Standard 900 mm Commercial Doors)"],
      ["Assembled Weight", "1,390 kg (Shipped Knock-Down: Modules on UN-Certified Wood Pallets + Flat-Pack Frame)"],
      ["Seismic Rating", "Zone 4 Anchored Base Frame"],
      ["Pack-Level Fire Unit", "Optional Embedded Micro-Aerosol Cartridge Inside Each 3U Module"],
      ["Operating Temperature", "-10°C to +50°C (Indoor Equipment Room)"],
      ["Local HMI Display", "4.3-inch Color Touchscreen on HV BCU (Live Cell Voltage/Temp Histogram)"]
    ],
    certifications: ["IEC 62619", "UL 1973", "UL 9540A (Module)", "CE-EMC/LVD", "VDE 2510-50", "UN38.3"],
    shipping20GP: {
      containerType: "20GP Palletized DG Cargo (UN3480 Wooden Crates)",
      maxUnits: 8,
      totalEnergyKwh: 1146.8,
      grossPayloadKg: 11920,
      transitSoc: "≤ 30% SoC Palletized Modules"
    }
  },
  {
    slug: "va-rack-lv512",
    sku: "VA-LV512-100A",
    name: "VA-Rack LV512",
    badge: "Distributor Fast-Turn Workhorse",
    category: "Low-Voltage 19\" Modular ESS",
    voltageClass: "Low-Voltage DC (51.2Vdc)",
    headline: "51.2 V / 5.12 kWh 19-Inch Rack-Mount LiFePO4 Distributor Module",
    summary: "High-turnover 3U 19-inch rack module built for solar wholesalers and installers serving light commercial, telecom, and off-grid backup projects. Features native plug-and-play BMS profiles for 20+ global LV inverters and scales up to 16 units (81.9 kWh) without an external hub.",
    idealFor: ["Regional Solar Distributors", "Light Commercial & Retail Backup", "Telecom BTS & Off-Grid Cabins"],
    keyMetrics: {
      nominalEnergyKwh: 5.12,
      usableEnergyKwh: 4.86,
      ratedPowerKw: 5.12,
      cRate: "1C Max / 0.8C Recommended",
      rtePercent: 96.2,
      cellSpec: "3.2V 100Ah Prismatic LFP (1P16S)",
      cooling: "Passive Natural Convection (0 dB Fanless)",
      cycleLife: "≥ 6,500 Cycles (25°C, 0.5C, 95% DoD)",
      ipRating: "IP20 19-Inch 3U Chassis",
      dimensionsMm: "442 × 420 × 132 mm",
      weightKg: 43.5,
      unitsPer20GP: 144,
      moqNote: "12 Units (1 Export Pallet = 61.4 kWh) / 144 Units per 20GP"
    },
    dcSpecs: [
      ["Nominal Voltage & Capacity", "51.2 Vdc / 100 Ah (5.12 kWh Total / 4.86 kWh @ 95% DoD)"],
      ["Operating Voltage Window", "44.8 Vdc – 57.6 Vdc"],
      ["Charge / Discharge Current", "80 A Continuous / 100 A Max Continuous / 150 A Peak (15s)"],
      ["Parallel Capacity (Hub-Free)", "Up to 16 Modules in Parallel (81.92 kWh) · Up to 64 with LV Hub"],
      ["Internal BMS MOSFET + Breaker", "125 A UL489 Front DC Breaker + Active Current-Limiting Pre-Charge"],
      ["Self-Discharge Rate", "< 2% per Month @ 25°C"]
    ],
    acSpecs: [
      ["Inverter Compatibility", "Native Firmware Profiles Selectable via OLED Menu (Victron, Deye, Growatt, SMA, Solis, Luxpower, Voltronic)"],
      ["Communication Ports", "1 × CAN (RJ45), 1 × RS485 (RJ45), 2 × RS485 Link Ports"],
      ["Power Terminals", "Amphenol SurLok Plus™ Quick-Lock 120A Touch-Safe Connectors"],
      ["Cold-Climate Option", "Optional Internal PTC Self-Heating Film (-20°C Low-Temp Charge Enable)"],
      ["OEM / White-Label Ready", "Custom Silk-Screen Front Bezel, Carton Artwork & BMS Protocol ID (MOQ 72 pcs)"],
      ["Installer Warranty Support", "10-Year Performance Design + 2% Free Spare BMS Board Quota per 20GP"]
    ],
    mechanicalAndSafety: [
      ["19-Inch Standard Chassis", "442 × 420 × 132 mm (3U) · Stackable Brackets or 8-Slot Cabinet Available"],
      ["Net / Gross Packaged Weight", "43.5 kg Net / 48.0 kg UN-4G Certified Carton"],
      ["Safety Certifications", "IEC 62619, UL 1973, UL 9540A Cell/Module, CE, RoHS, UN38.3"],
      ["Storage Temperature", "-20°C to +55°C"],
      ["Front Panel Diagnostics", "6-Segment SoC LED Bar + Alarm/Run LEDs + Protocol Selector"],
      ["Pallet Specification", "12 Units per Fumigation-Free Plywood Pallet (1,100 × 1,100 × 1,080 mm, 605 kg)"]
    ],
    certifications: ["IEC 62619", "UL 1973", "UL 9540A", "CE-EMC", "UN38.3", "RoHS"],
    shipping20GP: {
      containerType: "20GP DG Container (12 Pallets × 12 Modules = 144 Units)",
      maxUnits: 144,
      totalEnergyKwh: 737.2,
      grossPayloadKg: 7260,
      transitSoc: "≤ 30% SoC UN-4G Cartons on Heat-Treated Pallets"
    }
  }
];
