export const siteConfig = {
  name: "Syncwave",
  legalName: "Syncwave Automation Private Limited",
  tagline: "Modular automation, engineered for India.",
  description:
    "Syncwave Automation designs modular, retrofit-friendly home and industrial automation systems for Indian homes, businesses and infrastructure — built around software-defined switching, privacy-first sensing and real energy savings.",
  domain: "syncwaveautomation.com",
  cin: "U62091TN2024PTC169197",
  registeredAddress:
    "F1, Plot 114, 4th Street, Kandasamy Nagar, Palavakkam, Thiruvanmiyur, Chennai City Corporation, Kanchipuram District, Chennai - 600041, Tamil Nadu, India",
  emails: {
    general: "info@syncwaveautomation.com",
    support: "support@syncwaveautomation.com",
    sales: "sales@syncwaveautomation.com",
  },
  governingLaw: "the courts at Chennai, Tamil Nadu, India",
} as const;

export type ProductStatus = "available" | "coming-soon" | "pilot";

export interface ProductFeature {
  title: string;
  description: string;
}

export interface Product {
  slug: string;
  name: string;
  category: string;
  status: ProductStatus;
  tagline: string;
  summary: string;
  heroPoints: string[];
  overview: string[];
  features: ProductFeature[];
  specs?: { label: string; value: string }[];
  idealFor: string[];
}

export const products: Product[] = [
  {
    slug: "modular-switch-controller",
    name: "Automize Modular Switch Controller",
    category: "Home Automation",
    status: "pilot",
    tagline: "Software-defined switching for every room, without rewiring.",
    summary:
      "A master-and-slave switchboard system that turns your existing wall switches into programmable, app-controlled automation points — no electrician, no new wiring, no proprietary lock-in.",
    heroPoints: [
      "No rewiring — fits existing switchboards",
      "Works fully offline from day one",
      "Reassign any switch to any load, anytime",
    ],
    overview: [
      "Most smart switches force a choice: rip out your wiring for a new system, or settle for a single inflexible relay bolted onto an existing switch. Automize does neither. One master node per switchboard carries its own relay and physical switch, and connects — via simple magnetic, plug-and-play connectors — to up to seven slave modules in the same board.",
      "Every physical switch keeps working exactly as a switch should, instantly and locally, with zero dependency on Wi-Fi, the cloud, or even the rest of the chain being powered. On top of that local reliability, the app layer lets you reprogram what a switch controls, group devices into scenes, schedule routines, and monitor usage — all without an electrician re-wiring a single wire.",
    ],
    features: [
      {
        title: "Retrofit by design",
        description:
          "Installs inside your existing switchboard. Built for Indian wiring conventions and older constructions that were never designed for smart systems.",
      },
      {
        title: "Local-first reliability",
        description:
          "Every switch toggles its own load instantly from its own firmware — it never waits on a network round-trip, so automation failures never mean a dark room.",
      },
      {
        title: "Software-defined control",
        description:
          "Reassign what any switch controls from the app. Move a switch from fan to light, create scenes, or combine switches into groups without touching wiring.",
      },
      {
        title: "Modular & scalable",
        description:
          "Start with one switchboard and expand module by module. The same architecture scales from a single room to a full multi-floor home.",
      },
      {
        title: "Privacy by architecture",
        description:
          "No cameras, no motion sensors that leak occupancy data externally. Core control logic runs locally, with cloud connectivity as an optional layer, not a requirement.",
      },
      {
        title: "Tiered connectivity",
        description:
          "Works at three levels — local hardware, LAN-direct app control, and full automation via an optional home gateway or cloud — so you only take on as much complexity as you need.",
      },
    ],
    idealFor: [
      "Homeowners retrofitting existing flats and independent houses",
      "Builders offering automation-ready units from handover",
      "Anyone who wants a smart home that still works when the internet doesn't",
    ],
  },
  {
    slug: "automated-pump-controller",
    name: "Automize Pump Controller",
    category: "Home Automation",
    status: "pilot",
    tagline: "Stop walking to the motor room. Start trusting your water supply.",
    summary:
      "A retrofit controller for your existing water pump and motor that adds app and schedule-based control, protection logic, and remote visibility — without replacing your motor or starter.",
    heroPoints: [
      "Works with your existing pump and wiring",
      "App, manual switch and schedule control together",
      "Built-in protection logic for safer unattended running",
    ],
    overview: [
      "Water pump automation in most Indian homes still means either manual switching at the motor room, or a basic timer with no visibility and no safety logic. The Automize Pump Controller sits alongside your existing pump and starter, adding remote on/off control, scheduling, and run-time monitoring while keeping the physical manual switch fully functional at all times.",
      "Like every Automize product, the pump controller follows a local-first philosophy: core switching and protection logic run on the device itself, so a lost Wi-Fi connection never means a flooded tank or a dry-running motor.",
    ],
    features: [
      {
        title: "Remote on/off from anywhere",
        description:
          "Start or stop your pump from the app over Wi-Fi or the internet, with manual override always available at the switchboard.",
      },
      {
        title: "Scheduling & automation",
        description:
          "Set fill schedules around your water supply timings, and let the system run unattended with confidence.",
      },
      {
        title: "Protection-aware operation",
        description:
          "Designed to reduce the risk of dry-running and unattended overruns through run-time limits and status feedback.",
      },
      {
        title: "No motor or starter replacement",
        description:
          "Installs alongside your existing pump and starter setup — retrofit-first, like the rest of the Automize range.",
      },
    ],
    idealFor: [
      "Independent homes and apartments with overhead tank systems",
      "Households managing irregular municipal water timings",
      "Anyone tired of forgetting a running motor",
    ],
  },
  {
    slug: "smart-street-light",
    name: "Automize Smart Street Light System",
    category: "Smart Infrastructure",
    status: "pilot",
    tagline: "Every pole, individually addressable. Every fault, visible instantly.",
    summary:
      "A wireless mesh of individually controllable street light nodes that replaces zone-switched contactor wiring, so a society, campus or city district can monitor and control every single light, not just whole zones.",
    heroPoints: [
      "Per-light control instead of whole-zone switching",
      "Self-healing wireless mesh — no single point of darkness",
      "Live fault detection and centralized monitoring",
    ],
    overview: [
      "Street lights today are almost always wired in series and switched by a single contactor per zone: the whole zone is on or off together, a failed lamp is only noticed when someone complains, and extending a zone means rewiring the chain. Automize's street light system replaces that model with a smart node at every pole and a wireless mesh connecting them.",
      "Every pole keeps permanent live and neutral wiring; a compact node at each pole switches its own lamp and talks to its neighbours over a self-healing wireless mesh led by a zone master. Zone masters report status upward for centralized monitoring, so a facilities team can see — and control — every single light, not just a zone.",
    ],
    features: [
      {
        title: "Individually addressable nodes",
        description:
          "Every pole is its own smart node, switchable and reportable independently of its neighbours — no more all-or-nothing zones.",
      },
      {
        title: "Self-healing mesh network",
        description:
          "Nodes relay for each other over a wireless mesh, so the network keeps working even if an individual link drops.",
      },
      {
        title: "Fault detection, not guesswork",
        description:
          "Missed heartbeats and state mismatches are flagged automatically, so a dead lamp or stuck relay surfaces long before a resident complains.",
      },
      {
        title: "Fail-safe local fallback",
        description:
          "If central control is ever unreachable, nodes fall back to a local night schedule rather than leaving the street dark.",
      },
      {
        title: "Centralized visibility",
        description:
          "Zone-level and pole-level status rolls up to a central dashboard for facilities, campus or municipal teams to monitor and act on.",
      },
      {
        title: "Minimal rewiring",
        description:
          "Designed to retrofit onto existing pole wiring — permanent live and neutral at each pole, with no switched signal cabling required.",
      },
    ],
    idealFor: [
      "Residential societies and gated campuses",
      "Educational and corporate campuses",
      "Municipal and smart-city street lighting programs",
    ],
  },
];

export const industrialHighlights = [
  {
    title: "Built to scale beyond a single building",
    description:
      "The same modular relay-and-master architecture that powers a home scales to multi-floor buildings, factory floors and multi-site enterprises — add control units and modules as the facility grows, without replacing what's already installed.",
  },
  {
    title: "Real-time energy monitoring",
    description:
      "Track power consumption across connected loads, identify the biggest draws, and act on it — instead of discovering high usage only when the bill arrives.",
  },
  {
    title: "Automated, rule-based efficiency",
    description:
      "Schedule equipment around shift timings and peak tariff hours, and let occupancy-aware automation cut usage in unoccupied spaces automatically.",
  },
  {
    title: "Privacy-conscious occupancy sensing",
    description:
      "Wi-Fi CSI-based presence sensing is designed to detect occupancy for automation and energy savings without cameras or image capture, suiting secure enterprise environments.",
  },
  {
    title: "Resilient to Indian power conditions",
    description:
      "Designed with voltage fluctuations and outages common to Indian infrastructure in mind, rather than assuming the clean, stable power grids most imported systems are built for.",
  },
  {
    title: "Local control, optional cloud",
    description:
      "Core automation logic can run on local infrastructure, with cloud connectivity available for remote access and multi-site reporting — not mandatory for day-to-day operation.",
  },
];

export const legalNav = [
  { href: "/legal/terms", label: "Terms & Conditions" },
  { href: "/legal/privacy", label: "Privacy Policy" },
  { href: "/legal/refund-policy", label: "Refund & Cancellation Policy" },
  { href: "/legal/shipping-policy", label: "Shipping & Delivery Policy" },
  { href: "/legal/disclaimer", label: "Disclaimer" },
];

export const mainNav = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/industrial", label: "Industrial" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
