// Single source of truth for every public page.
// Used by: <RouteMeta> (title/description on client navigation),
// scripts/prerender.js (static HTML per page + sitemap.xml).
// Add a page here when you add a <Route> in App.jsx.

export const SITE_URL = "https://www.intute.in";
export const SITE_NAME = "Intute.ai";
export const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

export const routes = [
  {
    path: "/",
    title: "Intute.ai | AI for Mobility, EV Control & Driver Safety",
    description:
      "Intute.ai builds AI-powered mobility solutions: VeloConnect Lite vehicle control units, driver distraction detection and real-time EV analytics. DPIIT-recognised startup in Noida, India.",
    changefreq: "monthly",
    priority: 1.0,
  },
  {
    path: "/about",
    title: "About Us | Intute.ai",
    description:
      "Intute.ai combines Model-Based Design, embedded firmware and efficient AI models to deliver low-cost, scalable solutions for road, vehicle and driver safety.",
    changefreq: "yearly",
    priority: 0.8,
  },
  {
    path: "/vision",
    title: "Our Vision | Intute.ai",
    description:
      "Our vision for safer journeys: intelligent driver assistance, connected infrastructure, sustainable energy integration and smarter streets for all.",
    changefreq: "yearly",
    priority: 0.7,
  },
  {
    path: "/get-demo",
    title: "Products | Intute.ai",
    description:
      "Explore Intute.ai products: VeloConnect Lite vehicle control unit, AI driver distraction detection and an advanced EV dashboard with real-time diagnostics. Watch the demos.",
    changefreq: "monthly",
    priority: 0.9,
  },
  {
    path: "/products/veloconnect-lite",
    title: "VeloConnect Lite – ESP32 Vehicle Control Unit with CAN Bus | Intute.ai",
    description:
      "VeloConnect Lite is an ESP32-based logic controller with Bluetooth, GSM, Wi-Fi and CAN Bus, 12 rugged digital inputs (9–80V), analog input, relay output and a companion mobile app.",
    changefreq: "monthly",
    priority: 0.9,
  },
  {
    path: "/team",
    title: "Our Team | Intute.ai",
    description:
      "Meet the Intute.ai team of engineers and researchers building reliable AI, embedded and EV systems, led by founder Akshay Aggarwal.",
    changefreq: "monthly",
    priority: 0.6,
  },
  {
    path: "/blog",
    title: "Can India Have Autonomous Driving? | Intute.ai Blog",
    description:
      "Founder Akshay Aggarwal on what autonomous driving needs to work on Indian roads: LiDAR, radar, cameras and GNSS, India's unique challenges, and a different road to autonomy.",
    changefreq: "yearly",
    priority: 0.6,
    type: "article",
  },
  {
    path: "/contact",
    title: "Contact Us | Intute.ai",
    description:
      "Get in touch with Intute.ai for product demos, integrations and partnerships. Email info@intute.in or visit us at A5, Sector-68, Noida, Uttar Pradesh.",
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
