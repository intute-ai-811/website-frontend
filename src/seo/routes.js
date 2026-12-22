// Single source of truth for every public page.
// Used by: <RouteMeta> (title/description on client navigation),
// scripts/prerender.js (static HTML per page + sitemap.xml + per-page JSON-LD).
// Add a page here when you add a <Route> in App.jsx.

export const SITE_URL = "https://www.intute.in";
export const SITE_NAME = "Intute.ai";
export const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

const ORG = { "@id": `${SITE_URL}/#organization` };

// schema.org Product for a hardware product page.
const product = (path, name, description, image, category) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  "@id": `${SITE_URL}${path}#product`,
  name,
  description,
  image,
  category,
  url: `${SITE_URL}${path}`,
  brand: { "@type": "Brand", name: "Intute.ai" },
  manufacturer: ORG,
});

export const routes = [
  {
    path: "/",
    title: "Intute.ai | Electronics, Software and Automation for Electric Vehicles",
    description:
      "Intute.ai builds VeloConnect vehicle control units, EVCC CCS charging controllers, telematics with fleet dashboards and AI analytics, and factory automation for EV makers. Noida, India.",
    changefreq: "monthly",
    priority: 1.0,
  },
  {
    path: "/products",
    title: "Products: VCU, EV Charging, Telematics and Factory Automation | Intute.ai",
    description:
      "VeloConnect Lite and Pro vehicle control units, the EVCC for CCS charging, a telematics module with app, dashboard and AI analytics, and factory automation with ERP.",
    changefreq: "monthly",
    priority: 0.9,
  },
  {
    path: "/products/veloconnect-lite",
    title: "VeloConnect Lite – 24-pin Vehicle Control Unit (ESP32-C3, CAN) | Intute.ai",
    description:
      "VeloConnect Lite is a 24-pin VCU for 12 V vehicles: ESP32-C3, 1 CAN bus at 1 Mbit/s, 11 digital inputs (0–80 V), 0–5 V analog input, KTY input, PWM BLDC control and a 5 A isolated relay.",
    changefreq: "monthly",
    priority: 0.9,
    image: `${SITE_URL}/og/veloconnect-lite.jpg`,
    jsonLd: product(
      "/products/veloconnect-lite",
      "VeloConnect Lite",
      "24-pin vehicle control unit for 12 V vehicles with one CAN bus, 11 digital inputs (0–80 V), analog and KTY inputs, PWM BLDC control and a 5 A isolated relay.",
      `${SITE_URL}/og/veloconnect-lite.jpg`,
      "Vehicle control unit",
    ),
  },
  {
    path: "/products/veloconnect-pro",
    title: "VeloConnect Pro – 64-pin Vehicle Control Unit, Dual CAN | Intute.ai",
    description:
      "VeloConnect Pro is a 64-pin VCU: two CAN buses (5 and 1 Mbit/s), 16 digital inputs (0–80 V), 4 analog inputs and outputs, 8 monitored 5 A high-side outputs, LIN and RS-232, 7–29 V supply.",
    changefreq: "monthly",
    priority: 0.9,
    image: `${SITE_URL}/og/veloconnect-pro.jpg`,
    jsonLd: product(
      "/products/veloconnect-pro",
      "VeloConnect Pro",
      "64-pin vehicle control unit with two CAN buses, 16 digital inputs, 4 analog inputs and outputs, 8 high-side outputs with current and fault monitoring, LIN and RS-232.",
      `${SITE_URL}/og/veloconnect-pro.jpg`,
      "Vehicle control unit",
    ),
  },
  {
    path: "/products/evcc",
    title: "EVCC – CCS Charging Communication Controller (ISO 15118, V2G) | Intute.ai",
    description:
      "The EVCC lets an electric vehicle talk to CCS chargers using DIN 70121 and ISO 15118, including vehicle-to-grid (V2G). CAN and RS-232 on the vehicle side, 12 V and 24 V versions.",
    changefreq: "monthly",
    priority: 0.8,
    image: `${SITE_URL}/og/evcc.jpg`,
    jsonLd: product(
      "/products/evcc",
      "EVCC – Electric Vehicle Communication Controller",
      "CCS charging communication controller supporting DIN 70121 and ISO 15118, including vehicle-to-grid, with CAN and RS-232 to the vehicle.",
      `${SITE_URL}/og/evcc.jpg`,
      "EV charging controller",
    ),
  },
  {
    path: "/products/telematics",
    title: "EV Telematics, Fleet Dashboard, Rider App and AI Analytics | Intute.ai",
    description:
      "A telematics module streams CAN data over LTE, Wi-Fi or Ethernet to a live fleet dashboard, VeloConnect rider apps for 2W and 3W, and AI analytics with a 14-day maintenance risk outlook.",
    changefreq: "monthly",
    priority: 0.9,
    image: `${SITE_URL}/og/telematics.jpg`,
    jsonLd: product(
      "/products/telematics",
      "VeloConnect Telematics and Fleet Analytics",
      "Telematics module, fleet dashboard, rider apps and AI analytics for electric vehicle and machine fleets.",
      `${SITE_URL}/og/telematics.jpg`,
      "Vehicle telematics",
    ),
  },
  {
    path: "/products/erp",
    title: "ERP CRM for Manufacturers: Sales, Stores, Production, Quality, Dispatch, Service | Intute.ai",
    description:
      "Intute.ai's ERP CRM runs sales and enquiries, purchase, stores, production and work orders, quality and PDI, dispatch tracking, service and HR in one system, connected to motor test benches.",
    changefreq: "monthly",
    priority: 0.9,
    image: `${SITE_URL}/og/erp.jpg`,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Intute.ai ERP CRM",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: `${SITE_URL}/products/erp`,
      image: `${SITE_URL}/og/erp.jpg`,
      description:
        "ERP CRM for manufacturers: sales and CRM, purchase, stores, production, quality, dispatch, service and HR.",
      publisher: { "@type": "Organization", name: "Intute.ai", url: SITE_URL },
    },
  },
  {
    path: "/factory-automation",
    title: "Factory Automation for EV Production: PLC, Winding, Motor Test + ERP | Intute.ai",
    description:
      "Intute.ai programs PLCs and automates winding machines and motor test benches. Each motor test runs on a VeloConnect VCU and is recorded in the ERP against the motor's serial number.",
    changefreq: "monthly",
    priority: 0.8,
    image: `${SITE_URL}/og/factory-automation.jpg`,
  },
  {
    path: "/get-demo",
    title: "Product Demos and AI Vision | Intute.ai",
    description:
      "Watch Intute.ai demos: VeloConnect Lite vehicle control, AI driver distraction detection and the EV dashboard with real-time diagnostics.",
    changefreq: "monthly",
    priority: 0.6,
  },
  {
    path: "/about",
    title: "About Us | Intute.ai",
    description:
      "Intute.ai combines Model-Based Design, embedded firmware and efficient AI models to build vehicle electronics, connected-fleet software and factory automation.",
    changefreq: "yearly",
    priority: 0.7,
  },
  {
    path: "/vision",
    title: "Our Vision | Intute.ai",
    description:
      "Our vision for safer journeys: intelligent driver assistance, connected infrastructure, sustainable energy integration and smarter streets for all.",
    changefreq: "yearly",
    priority: 0.5,
  },
  {
    path: "/team",
    title: "Our Team | Intute.ai",
    description:
      "Meet the Intute.ai team of engineers building vehicle electronics, embedded software, cloud platforms and applied AI, led by founder Akshay Aggarwal.",
    changefreq: "monthly",
    priority: 0.6,
  },
  {
    path: "/blog",
    title: "Can India Have Autonomous Driving? | Intute.ai Blog",
    description:
      "Founder Akshay Aggarwal on what autonomous driving needs to work on Indian roads: LiDAR, radar, cameras and GNSS, India's unique challenges, and a different road to autonomy.",
    changefreq: "yearly",
    priority: 0.5,
    type: "article",
  },
  {
    path: "/contact",
    title: "Contact Us | Intute.ai",
    description:
      "Ask Intute.ai for a quote, a datasheet or a dashboard demo. Email info@intute.in or visit us at A5, Sector-68, Noida, Uttar Pradesh.",
    changefreq: "yearly",
    priority: 0.7,
  },
];

export const notFoundMeta = {
  title: "Page Not Found | Intute.ai",
  description: "The page you are looking for does not exist.",
  noindex: true,
};

export const getRouteMeta = (pathname) => {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return routes.find((r) => r.path === clean) || notFoundMeta;
};

export const canonicalUrl = (path) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);
