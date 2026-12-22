// Product cards shared by the Products hub and the home page.
import liteImg from "../../assets/upgrade/lite.webp";
import proImg from "../../assets/upgrade/pro.webp";
import evccImg from "../../assets/upgrade/evcc.webp";
import appImg from "../../assets/upgrade/app-fleet.webp";
import windingImg from "../../assets/upgrade/winding.webp";
import liveCharts from "../../assets/upgrade/dash-live-charts.webp";
import erpImg from "../../assets/upgrade/erp-dashboard.webp";

export const productCards = [
  {
    to: "/products/veloconnect-lite",
    kicker: "VCU · 24 pin",
    title: "VeloConnect Lite",
    text: "For a 12 V vehicle on one CAN bus: 11 digital inputs, PWM motor control and a 5 A relay.",
    image: liteImg,
    imageAlt: "VeloConnect Lite controller",
  },
  {
    to: "/products/veloconnect-pro",
    kicker: "VCU · 64 pin",
    title: "VeloConnect Pro",
    text: "Two CAN networks, 16 digital inputs and 8 monitored high-side outputs.",
    image: proImg,
    imageAlt: "VeloConnect Pro controller",
  },
  {
    to: "/products/evcc",
    kicker: "Charging",
    title: "EVCC",
    text: "Lets the vehicle talk to CCS chargers (DIN 70121, ISO 15118), including V2G.",
    image: evccImg,
    imageAlt: "EVCC charging communication controller",
  },
  {
    to: "/products/telematics",
    kicker: "Connected",
    title: "Telematics, app and AI",
    text: "CAN data to the cloud, a live fleet dashboard, rider apps and an AI risk outlook.",
    image: appImg,
    imageAlt: "VeloConnect rider app screens",
  },
  {
    to: "/products/erp",
    kicker: "Software",
    title: "ERP CRM",
    text: "Sales, purchase, stores, production, quality, dispatch, service and HR in one system.",
    image: erpImg,
    imageAlt: "ERP CRM dashboard",
  },
  {
    to: "/factory-automation",
    kicker: "Production line",
    title: "Factory automation",
    text: "PLC programming, winding machines and motor test benches connected to the ERP.",
    image: windingImg,
    imageAlt: "Motor stator copper windings",
  },
  {
    to: "/get-demo",
    kicker: "Videos",
    title: "Demos and AI vision",
    text: "Watch the VeloConnect Lite, driver distraction detection and EV dashboard demos.",
    image: liveCharts,
    imageAlt: "Live vehicle charts on the dashboard",
    more: "Watch demos",
  },
];
