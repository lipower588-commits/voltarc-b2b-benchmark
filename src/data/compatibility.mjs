export const INVERTER_COMPATIBILITY = [
  {
    brand: "Deye",
    regionFocus: "Global (EU / ZA / LATAM / MEA)",
    voltageTopology: "LV 51.2V & HV 200–850V",
    compatibleVoltArc: ["VA-Rack LV512", "VA-Cube HV143"],
    inverterSeries: "SUN-5/8/12/16K-SG04LP1/LP3 (LV) · SUN-50/80/100K-SG01HP3 (HV)",
    protocol: "CAN 2.0B (500 kbps)",
    firmwareVersion: "BMS v3.14+ (Lithium Mode 00)",
    pinoutNote: "Standard RJ45 Pin 4 (CAN-H) / Pin 5 (CAN-L); auto-recognized closed-loop SoC & dynamic charge limit."
  },
  {
    brand: "Victron Energy",
    regionFocus: "Europe / Africa / Off-Grid Marine & Mining",
    voltageTopology: "LV 51.2V",
    compatibleVoltArc: ["VA-Rack LV512"],
    inverterSeries: "MultiPlus-II 48/5000–15000 · Quattro 48/10000+ (via Cerbo GX / Venus OS)",
    protocol: "VE.Can (CAN-bus BMS 500 kbps)",
    firmwareVersion: "BMS v3.14+ / Venus OS v3.30+",
    pinoutNote: "Use Type-A BMS-Can cable (VoltArc Pin 4/5 to Cerbo GX VE.Can Pin 7/8 with terminator); supports DVCC."
  },
  {
    brand: "SMA",
    regionFocus: "DACH / Western Europe / Australia",
    voltageTopology: "LV 51.2V & AC-Coupled C&I",
    compatibleVoltArc: ["VA-Rack LV512", "VA-Stack 260L"],
    inverterSeries: "Sunny Island 4.4M/6.0H/8.0H · Sunny Tripower Storage X",
    protocol: "CAN 500 kbps / SunSpec Modbus TCP",
    firmwareVersion: "BMS v3.12+ (SMA CAN Profile 02)",
    pinoutNote: "Direct closed-loop CAN handshake on Sunny Island; VA-Stack 260L integrates via plant EMS Modbus TCP."
  },
  {
    brand: "Solis",
    regionFocus: "UK / EU / US / Australia / LATAM",
    voltageTopology: "LV 51.2V & HV 160–800V",
    compatibleVoltArc: ["VA-Rack LV512", "VA-Cube HV143"],
    inverterSeries: "S6-EH1P(3-8)K-L · S6-EH3P(29.9-50)K-H Commercial Hybrid",
    protocol: "CAN 2.0B (500 kbps)",
    firmwareVersion: "BMS v3.14+ (Pylon/VoltArc HV-CAN ID)",
    pinoutNote: "Select 'User-Defined / Pylon-HV' or 'VoltArc-CAN' in SolisCloud commissioning app; zero dip-switch setup."
  },
  {
    brand: "GoodWe",
    regionFocus: "Europe / Australia / Asia-Pacific",
    voltageTopology: "HV 180–800V & LV 51.2V",
    compatibleVoltArc: ["VA-Cube HV143", "VA-Rack LV512"],
    inverterSeries: "ET Series 15–30kW / ET 50kW C&I Hybrid · ES G2 Series",
    protocol: "CAN 500 kbps",
    firmwareVersion: "BMS v3.15+ / SolarGo App",
    pinoutNote: "Pin 4/5 straight-through shielded CAT6 cable; supports peak-shaving & backup reserve SoC scheduling."
  },
  {
    brand: "Sungrow (PV Plant Co-Control)",
    regionFocus: "Global C&I Rooftop Retrofits",
    voltageTopology: "AC-Coupled 400Vac 3P4W",
    compatibleVoltArc: ["VA-Stack 260L", "VA-Stack 215H"],
    inverterSeries: "SG50CX-P2 / SG110CX / SG125CX-P2 Commercial String PV Inverters",
    protocol: "Modbus TCP / RS485 Anti-Backflow EMS",
    firmwareVersion: "VoltArc EdgeEMS v2.6+",
    pinoutNote: "AC-coupled retrofit behind existing PV meter; EdgeEMS dynamically throttles PV + BESS for zero-export compliance."
  },
  {
    brand: "ATESS",
    regionFocus: "Africa / Mining / Island Microgrids",
    voltageTopology: "HV 500–850V",
    compatibleVoltArc: ["VA-Cube HV143"],
    inverterSeries: "HPS 50 / 100 / 150 kW Hybrid · PCS 100–500 kW",
    protocol: "CAN 2.0B / RS485 Modbus RTU",
    firmwareVersion: "BMS HV-BCU v2.4+",
    pinoutNote: "Verified multi-rack master BCU handshake with ATESS bypass cabinet & diesel generator dry-contact start."
  },
  {
    brand: "Growatt",
    regionFocus: "LATAM / Southeast Asia / Middle East",
    voltageTopology: "LV 51.2V & HV Commercial",
    compatibleVoltArc: ["VA-Rack LV512", "VA-Cube HV143"],
    inverterSeries: "SPF 5000ES / 6000ES Plus · WIT 50–100K-HU Three-Phase Hybrid",
    protocol: "CAN (Pin 4/5) or RS485 (Pin 1/2)",
    firmwareVersion: "BMS v3.10+ (Li Protocol L51 / L02)",
    pinoutNote: "Set Growatt Setting 05 -> 'LI' and Protocol -> '51' (CAN) or '02' (RS485)."
  },
  {
    brand: "Megarevo",
    regionFocus: "North America / C&I Microgrids / MEA",
    voltageTopology: "HV 600–850V & LV 51.2V",
    compatibleVoltArc: ["VA-Cube HV143", "VA-Rack LV512"],
    inverterSeries: "MPS 50kW / 100kW / 250kW Hybrid Microgrid Inverter",
    protocol: "CAN 2.0B / Modbus TCP",
    firmwareVersion: "BMS HV-BCU v2.4+",
    pinoutNote: "Pre-tested seamless off-grid transfer (<20ms) and unbalanced three-phase commercial load handling."
  },
  {
    brand: "LuxpowerTek",
    regionFocus: "UK / US Split-Phase / LATAM / ZA",
    voltageTopology: "LV 51.2V",
    compatibleVoltArc: ["VA-Rack LV512"],
    inverterSeries: "LXP-LB-US 12K · SNA 5000/6000 · GEN-LB-EU 6K/10K",
    protocol: "CAN 500 kbps",
    firmwareVersion: "BMS v3.12+ (Lux CAN Profile 06)",
    pinoutNote: "Straight RJ45 cable Pin 4 (CAN-H) / Pin 5 (CAN-L); reads individual pack voltage, temp & cycle counter."
  },
  {
    brand: "Schneider Electric",
    regionFocus: "North America / Industrial Critical Power",
    voltageTopology: "LV 51.2V & Plant SCADA",
    compatibleVoltArc: ["VA-Rack LV512", "VA-Stack 260L"],
    inverterSeries: "Conext XW Pro 6848 · EcoStruxure Microgrid Advisor",
    protocol: "Modbus RTU / SunSpec Modbus TCP (InsightHome / Gateway)",
    firmwareVersion: "BMS v3.14+ / EdgeEMS v2.6+",
    pinoutNote: "Closed-loop BMS integration via Conext Gateway RS485 or plant-level SunSpec Modbus TCP."
  },
  {
    brand: "Studer Innotec",
    regionFocus: "Switzerland / Alpine & Remote Telecom",
    voltageTopology: "LV 51.2V",
    compatibleVoltArc: ["VA-Rack LV512"],
    inverterSeries: "Xtender XTH 5000-48 / 8000-48 (with Xcom-CAN)",
    protocol: "CAN 500 kbps (Activity Control Mode)",
    firmwareVersion: "BMS v3.14+",
    pinoutNote: "Compatible with Studer Xcom-CAN bridge using standard 19-inch LFP CAN telegram protocol."
  }
];
