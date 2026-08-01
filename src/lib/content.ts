import type { SensorArtKey } from "@/components/art/sensor-art";

/**
 * Every piece of site copy lives here.
 *
 * PLACEHOLDER NOTICE: the reference site (jirehautomation.com) was not
 * reachable from the build environment, so the specifics below — product
 * names, figures, addresses, certifications — are realistic stand-ins for
 * an industrial sensing business, not the client's real details. Replace
 * the values in this file and the whole site updates; no component edits
 * required. Fields that must be verified before launch are marked TODO.
 */

export const company = {
  name: "Jireh Sensing",
  legalName: "Jireh Sensing Pvt. Ltd.", // TODO: confirm legal entity name
  tagline: "Precision sensing for industry",
  founded: 2009, // TODO: confirm
  // TODO: replace all contact details with the client's real ones
  phone: "+91 00000 00000",
  email: "enquiry@jirehsensing.com",
  address: {
    line1: "Plot 00, Industrial Estate",
    line2: "Phase II",
    city: "Pune",
    state: "Maharashtra",
    postcode: "411000",
    country: "India",
  },
  hours: "Mon – Sat, 09:00 – 18:30 IST",
};

export const nav = [
  { label: "Products", href: "/products" },
  { label: "Industries", href: "/industries" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const hero = {
  eyebrow: "Industrial Sensing & Instrumentation",
  headlineLines: ["Measure it", "precisely."],
  accentWord: "precisely.",
  lead: "Sensors, transmitters and signal conditioning for process and factory automation — specified, supplied and commissioned by engineers who have stood on the plant floor.",
  primaryCta: { label: "Request a quote", href: "/contact" },
  secondaryCta: { label: "Browse the range", href: "/products" },
  ticker: [
    "IP69K rated",
    "IO-Link ready",
    "ATEX / IECEx options",
    "48-hour dispatch",
  ],
};

export const trustBar = {
  label: "Trusted on the line by",
  // TODO: replace with the client's real customer or principal brands
  logos: [
    "AUTOMOTIVE OEM",
    "PHARMA GROUP",
    "STEEL WORKS",
    "F&B PROCESSING",
    "CEMENT PLC",
    "WATER UTILITY",
    "PACKAGING CO",
    "TEXTILE MILLS",
  ],
};

export type Capability = {
  index: string;
  title: string;
  body: string;
};

export const capabilities: Capability[] = [
  {
    index: "001",
    title: "Application engineering, not order taking",
    body: "We size the sensor to the process — media, temperature, vibration, washdown regime — before a part number is ever quoted.",
  },
  {
    index: "002",
    title: "Calibration traceable to national standards",
    body: "In-house calibration bench with certificates traceable to NABL-accredited references, issued with every instrument.",
  },
  {
    index: "003",
    title: "Stock held locally",
    body: "Fast-moving proximity, photoelectric and pressure ranges held on the shelf. Same-day pick, 48-hour dispatch nationwide.",
  },
  {
    index: "004",
    title: "Retrofit without re-engineering",
    body: "Drop-in form factors and configurable outputs let you replace ageing instruments without touching the control narrative.",
  },
  {
    index: "005",
    title: "Commissioning support on site",
    body: "Field engineers available for installation, loop checks and operator handover — not a phone number in another time zone.",
  },
  {
    index: "006",
    title: "Ten-year availability commitment",
    body: "Product lines are supported for a decade from launch, so a spare is a purchase order rather than a redesign.",
  },
];

export const statement = {
  eyebrow: "Why it matters",
  text: "A process is only as reliable as the signal it is controlled by. Every drifting transmitter, every mis-specified proximity switch, every sensor that fails a washdown becomes downtime, scrap and a maintenance call at three in the morning. We exist to make that signal trustworthy.",
  accentWords: ["downtime,", "scrap", "trustworthy."],
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  art: SensorArtKey;
  summary: string;
  specs: { label: string; value: string }[];
  applications: string[];
  featured?: boolean;
};

export const products: Product[] = [
  {
    slug: "inductive-proximity",
    name: "Inductive Proximity",
    category: "Position & Presence",
    art: "proximity",
    summary:
      "Non-contact metal detection in M8 to M30 barrels, shielded and unshielded, with extended sensing ranges for high-speed indexing.",
    specs: [
      { label: "Sensing range", value: "1 – 40 mm" },
      { label: "Output", value: "PNP / NPN / IO-Link" },
      { label: "Protection", value: "IP67 – IP69K" },
      { label: "Switching freq.", value: "up to 5 kHz" },
    ],
    applications: ["End-of-travel", "Rotation monitoring", "Part-in-place"],
    featured: true,
  },
  {
    slug: "pressure-transmitters",
    name: "Pressure Transmitters",
    category: "Process Measurement",
    art: "pressure",
    summary:
      "Piezoresistive and ceramic-cell transmitters for hydraulic, pneumatic and hygienic duty, with flush diaphragm options for viscous media.",
    specs: [
      { label: "Range", value: "-1 – 600 bar" },
      { label: "Accuracy", value: "±0.25 % FS" },
      { label: "Output", value: "4–20 mA / 0–10 V" },
      { label: "Process temp.", value: "-40 – 125 °C" },
    ],
    applications: ["Hydraulic power packs", "CIP circuits", "Compressor control"],
    featured: true,
  },
  {
    slug: "temperature-probes",
    name: "Temperature Probes",
    category: "Process Measurement",
    art: "temperature",
    summary:
      "Pt100 and Pt1000 RTD assemblies plus type-K thermocouples, with thermowells sized to the process and heads rated for the environment.",
    specs: [
      { label: "Element", value: "Pt100 / Pt1000 / Type K" },
      { label: "Range", value: "-200 – 600 °C" },
      { label: "Class", value: "A / AA (IEC 60751)" },
      { label: "Connection", value: "G½ / NPT½ / Tri-clamp" },
    ],
    applications: ["Reactor jackets", "Bearing monitoring", "Oven profiling"],
    featured: true,
  },
  {
    slug: "photoelectric",
    name: "Photoelectric Sensors",
    category: "Position & Presence",
    art: "photoelectric",
    summary:
      "Through-beam, retro-reflective and diffuse ranges with background suppression for reliable detection of dark, glossy and transparent targets.",
    specs: [
      { label: "Range", value: "up to 60 m (through-beam)" },
      { label: "Light source", value: "Red / infrared / laser" },
      { label: "Response", value: "< 0.5 ms" },
      { label: "Protection", value: "IP67" },
    ],
    applications: ["Conveyor gating", "Label detection", "Bottle counting"],
    featured: true,
  },
  {
    slug: "level-measurement",
    name: "Level Measurement",
    category: "Process Measurement",
    art: "level",
    summary:
      "Ultrasonic, radar and vibrating-fork instruments for continuous level and point-level alarm across liquids, slurries and bulk solids.",
    specs: [
      { label: "Range", value: "0.25 – 30 m" },
      { label: "Technology", value: "Ultrasonic / 80 GHz radar" },
      { label: "Accuracy", value: "±2 mm (radar)" },
      { label: "Output", value: "4–20 mA HART" },
    ],
    applications: ["Tank farms", "Silo inventory", "Sump control"],
    featured: true,
  },
  {
    slug: "flow-meters",
    name: "Flow Meters",
    category: "Process Measurement",
    art: "flow",
    summary:
      "Electromagnetic, vortex and thermal mass meters sized for the line, with straight-run guidance included in every quotation.",
    specs: [
      { label: "Line size", value: "DN15 – DN300" },
      { label: "Accuracy", value: "±0.5 % of reading" },
      { label: "Liner", value: "PTFE / hard rubber" },
      { label: "Output", value: "4–20 mA / pulse / Modbus" },
    ],
    applications: ["Water balance", "Dosing skids", "Compressed-air audit"],
    featured: true,
  },
  {
    slug: "vision-systems",
    name: "Vision Systems",
    category: "Inspection",
    art: "vision",
    summary:
      "Smart cameras and code readers for presence-absence checks, OCR, date-code verification and dimensional gauging on the line.",
    specs: [
      { label: "Resolution", value: "1.6 – 12 MP" },
      { label: "Inspection rate", value: "up to 120 parts/min" },
      { label: "Interface", value: "EtherNet/IP · PROFINET" },
      { label: "Lighting", value: "Integrated ring / bar" },
    ],
    applications: ["Date-code checks", "Cap inspection", "Traceability"],
  },
  {
    slug: "signal-conditioning",
    name: "Signal Conditioning",
    category: "Controls & Interface",
    art: "controller",
    summary:
      "Isolators, converters, IO-Link masters and remote IO that get the measurement into the controller cleanly and without ground loops.",
    specs: [
      { label: "Isolation", value: "3 kV galvanic" },
      { label: "Channels", value: "1 – 16" },
      { label: "Protocols", value: "IO-Link · Modbus · PROFINET" },
      { label: "Mounting", value: "DIN rail TS35" },
    ],
    applications: ["Ground-loop breaking", "Signal splitting", "Retrofit IO"],
  },
];

export type Industry = {
  name: string;
  blurb: string;
  points: string[];
};

export const industries: Industry[] = [
  {
    name: "Food & Beverage",
    blurb:
      "Hygienic design, washdown survivability and materials that satisfy an audit.",
    points: ["IP69K housings", "3-A / EHEDG options", "CIP-rated seals"],
  },
  {
    name: "Pharmaceutical",
    blurb:
      "Documented, calibrated and traceable instrumentation for validated processes.",
    points: ["Calibration certificates", "Material traceability", "IQ/OQ support"],
  },
  {
    name: "Automotive",
    blurb:
      "High-cycle sensing that keeps pace with indexing lines and robotic cells.",
    points: ["5 kHz switching", "Weld-field immune", "Short-circuit protected"],
  },
  {
    name: "Water & Wastewater",
    blurb:
      "Instruments that survive submersion, aggressive media and remote sites.",
    points: ["Submersible ranges", "Radar level", "Low-power telemetry"],
  },
  {
    name: "Steel & Metals",
    blurb:
      "Measurement that holds up to radiant heat, scale, vibration and shock.",
    points: ["High-temp probes", "Armoured cabling", "Cooled housings"],
  },
  {
    name: "Packaging",
    blurb:
      "Detection of clear film, glossy foil and dark substrates at line speed.",
    points: ["Transparent detection", "Sub-ms response", "Compact form factors"],
  },
];

export const assurance = {
  eyebrow: "How we work",
  title: "Specified right, supported after",
  panels: [
    {
      title: "Before you buy",
      lead: "The specification is the job. Get it wrong and no amount of support recovers it.",
      icon: "spec" as const,
      items: [
        "Application review with a field engineer, on site or over a call",
        "Media, temperature and washdown compatibility checked against datasheets",
        "Sample units available for trial on your line before you commit",
        "Written recommendation with the reasoning, not just a part number",
        "Straight-run, mounting and orientation guidance included in the quote",
      ],
    },
    {
      title: "After you buy",
      lead: "Instruments live in the plant for a decade. Support has to last that long too.",
      icon: "support" as const,
      items: [
        "Calibration certificates traceable to national standards, with every unit",
        "Commissioning and loop-check attendance during your shutdown window",
        "Operator and maintenance handover so the plant team owns the asset",
        "Ten-year spares availability from the date a line is introduced",
        "Recalibration and repair turnaround managed in-house",
      ],
    },
  ],
};

export const stats = [
  { value: 15, suffix: "+", label: "Years specifying instrumentation" },
  { value: 4200, suffix: "+", label: "Instruments commissioned" },
  { value: 48, suffix: "h", label: "Dispatch on stocked lines" },
  { value: 99.2, suffix: "%", label: "On-time delivery, last 12 months" },
];

export const process = [
  {
    index: "01",
    title: "Understand the process",
    body: "We start with the media, the duty cycle and the failure you're trying to design out — not with a catalogue.",
  },
  {
    index: "02",
    title: "Specify and sample",
    body: "A written recommendation with the engineering reasoning, plus a trial unit on your line where it matters.",
  },
  {
    index: "03",
    title: "Supply and calibrate",
    body: "Instruments arrive calibrated, certificated and configured to the outputs your controller expects.",
  },
  {
    index: "04",
    title: "Commission and hand over",
    body: "On-site installation support, loop checks and a handover your maintenance team can actually run with.",
  },
];

export const ctaBlock = {
  eyebrow: "Start a conversation",
  headlineLines: ["Tell us what", "you need to measure."],
  body: "Send the application — media, range, environment, output — and you'll get an engineered recommendation back, not a catalogue dump.",
  cta: { label: "Request a quote", href: "/contact" },
};

export const enquiryReasons = [
  "Specify a sensor for an application",
  "Request a quotation",
  "Arrange calibration or repair",
  "Book commissioning support",
  "Become a distribution partner",
  "Something else",
];
