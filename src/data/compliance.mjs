export const COMPLIANCE_DOCS = [
  {
    code: "UL 9540A (4th Ed.)",
    title: "Thermal Runaway Fire Propagation Test Method",
    scope: "Cell, Pack & Unit-Level Gas Composition, Heat Release & Deflagration Evaluation",
    models: ["VA-Stack 260L", "VA-Stack 215H", "VA-Cube HV143", "VA-Rack LV512"],
    regions: ["North America", "EU / UK", "Australia / CEC", "Global Maritime"],
    labBody: "TÜV Rheinland / UL Witnessed Lab",
    status: "Verified Test Dossier Ready (Summary PDF Public · Full Raw Report Under NDA/RFQ)",
    docType: "Safety Test Report"
  },
  {
    code: "IEC 62619:2022",
    title: "Safety Requirements for Secondary Lithium Cells & Batteries in Industrial Applications",
    scope: "Overcharge, External Short-Circuit, Drop, Thermal Abuse & BMS Functional Safety (IEC 60730-1 Annex H)",
    models: ["VA-Stack 260L", "VA-Stack 215H", "VA-Cube HV143", "VA-Rack LV512"],
    regions: ["EU / UK", "Australia / CEC", "LATAM / MEA / ZA"],
    labBody: "TÜV SÜD CB Scheme Certificate",
    status: "CB Certificate & Test Report Available on RFQ",
    docType: "CB Safety Certificate"
  },
  {
    code: "UN38.3 Rev.7 + MSDS",
    title: "UN Manual of Tests and Criteria Part III Subsection 38.3 (T1–T8)",
    scope: "Altitude Simulation, Thermal Cycling, Vibration, 50g Shock, Crush & Transport Summary",
    models: ["VA-Stack 260L", "VA-Stack 215H", "VA-Cube HV143", "VA-Rack LV512"],
    regions: ["Global Maritime", "EU / UK", "North America", "Australia / CEC", "LATAM / MEA / ZA"],
    labBody: "CNAS / ILAC-MRA Accredited Dangerous Goods Lab",
    status: "2026 Annual UN38.3 Test Summary & GHS MSDS Ready for Forwarder Booking",
    docType: "Customs & Shipping"
  },
  {
    code: "IMO / IMDG Class 9 (UN3480)",
    title: "Dangerous Goods Packaging & Maritime Container Stowage Dossier",
    scope: "UN-4G / Large Packaging LP903 Certificate, ≤30% Factory Transit SoC Log & Container CTU Packing Declaration",
    models: ["VA-Stack 260L", "VA-Stack 215H", "VA-Cube HV143", "VA-Rack LV512"],
    regions: ["Global Maritime", "LATAM / MEA / ZA", "EU / UK", "North America"],
    labBody: "Maritime Classification & Customs Inspection Bureau",
    status: "Issued per Shipment Lot with Serial-Matched SoC Certificate",
    docType: "Customs & Shipping"
  },
  {
    code: "EN 50549-1 / VDE-AR-N 4105 & 4110",
    title: "European Low & Medium Voltage Grid Connection Compliance ( integrated PCS )",
    scope: "Fault Ride-Through (LVRT/HVRT), Reactive Power Q(U) Curve, Frequency Watt Droop & Anti-Islanding",
    models: ["VA-Stack 260L", "VA-Stack 215H"],
    regions: ["EU / UK"],
    labBody: "Bureau Veritas / VDE Accredited Grid Lab",
    status: "Compliant for EU 400Vac 50Hz C&I Interconnections (Country Parameter Profiles Pre-Loaded)",
    docType: "Grid Code Certificate"
  },
  {
    code: "IEC 62477-1 & IEC 62040-1",
    title: "Power Electronic Converter Systems (PECS) & Uninterruptible Power Safety",
    scope: "Dielectric Strength, Clearance/Creepage (1,500 Vdc), Touch Current & Short-Circuit Withstand",
    models: ["VA-Stack 260L", "VA-Stack 215H"],
    regions: ["EU / UK", "Australia / CEC", "LATAM / MEA / ZA"],
    labBody: "SGS-CSTC / TÜV Rheinland",
    status: "Full Declaration of Conformity (DoC) Available",
    docType: "Electrical Safety"
  },
  {
    code: "UL 1973 (3rd Ed.)",
    title: "Standard for Batteries for Use in Stationary and Motive Auxiliary Power Applications",
    scope: "Stationary LFP Module & HV Rack Construction, Dielectric & Single-Fault Tolerance",
    models: ["VA-Stack 215H", "VA-Cube HV143", "VA-Rack LV512"],
    regions: ["North America", "LATAM / MEA / ZA"],
    labBody: "NRTL / ETL / UL Recognized Component",
    status: "Module & Rack Level Dossier Ready for AHJ Permitting",
    docType: "NRTL Safety Standard"
  },
  {
    code: "IEC 61000-6-2 / 6-4 (CE-EMC)",
    title: "Industrial Electromagnetic Compatibility Immunity & Emission",
    scope: "Radiated/Conducted RF Emission, 4kV Surge Immunity, ESD & Harmonic THDi < 1.8%",
    models: ["VA-Stack 260L", "VA-Stack 215H", "VA-Cube HV143", "VA-Rack LV512"],
    regions: ["EU / UK", "Australia / CEC", "LATAM / MEA / ZA"],
    labBody: "Intertek / TÜV EMC Chamber",
    status: "CE-EMC Certificate & Test Plots Ready",
    docType: "EMC Compliance"
  },
  {
    code: "NRS 097-2-1 & AS/NZS 4777.2 Pairing",
    title: "South Africa & Australia Regional Grid Export Readiness",
    scope: "Verified Pairing with NRS 097-2-1 (ZA) & CEC-Listed Hybrid Inverters (Deye / Solis / Sungrow / GoodWe)",
    models: ["VA-Cube HV143", "VA-Rack LV512", "VA-Stack 260L"],
    regions: ["Australia / CEC", "LATAM / MEA / ZA"],
    labBody: "Regional Utility & CEC Pairing Matrix",
    status: "Municipal Utility Submission Pack Available",
    docType: "Grid Code Certificate"
  },
  {
    code: "ISO 9001 / ISO 14001 / ISO 45001",
    title: "Automated Pack Line Traceability & ESG Manufacturing Audit",
    scope: "MES Cell Barcode-to-Cabinet Serial Traceability, 100% EOL Full-Power Aging & Helium Leak Test",
    models: ["VA-Stack 260L", "VA-Stack 215H", "VA-Cube HV143", "VA-Rack LV512"],
    regions: ["EU / UK", "North America", "Australia / CEC", "LATAM / MEA / ZA"],
    labBody: "DNV / BSI Annual Surveillance Audit",
    status: "Valid Through 2028 · Live Video Factory FAT Supported",
    docType: "Factory Quality Audit"
  }
];
