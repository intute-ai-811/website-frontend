import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { useRef, useState, useEffect } from "react";
import "./homepage.css";
import nvidia from "../../assets/NvidiaImage.png";
import opencv from "../../assets/OpenCVImage.png";
import heroVideo from "../../assets/3d-video.mp4";
import { Section, Cards, LinkCards, Flow, Shot, List, Cta } from "../../components/Product/ProductKit";
import { productCards } from "../Products/productCards";
import equipFleet from "../../assets/upgrade/equip-fleet.webp";
import fleetMap from "../../assets/upgrade/dash-fleet-map.webp";

const stack = [
  { kicker: "In the vehicle", title: "Controllers and charging", text: "VeloConnect VCU (Lite and Pro) and the EVCC for CCS charging." },
  { kicker: "Connected", title: "Telematics module", text: "CAN data to the cloud over LTE, Wi-Fi or Ethernet." },
  { kicker: "In the cloud", title: "App, dashboard and AI", text: "Status, faults, history and a risk outlook for every vehicle." },
  { kicker: "On the production line", title: "Factory automation", text: "PLCs, winding machines, motor test benches and ERP CRM to run the factory." },
];

const readSendAct = [
  { title: "Read", text: "Controllers read switches, sensors and charging signals." },
  { title: "Send", text: "Telematics streams CAN data from every vehicle." },
  { title: "Act", text: "Dashboards and AI show what to service, and when." },
];

const story = [
  { title: "Control", text: "A VeloConnect VCU runs the vehicle: inputs, motor, loads and charging." },
  { title: "Safety", text: "Proven on the ramp: slope tests and automatic braking before a vehicle ships." },
  { title: "Connectivity", text: "The telematics module streams CAN and GPS data every few seconds." },
  { title: "Cloud", text: "A fleet map, live charts, fault history and raw data export." },
  { title: "Driver", text: "The VeloConnect app shows speed, range, charge and faults on the phone." },
  { title: "Intelligence", text: "Daily sensor checks, ranges re-learned weekly and a 14-day risk outlook." },
];

const WELCOME_LINES = ["Welcome to Intute.ai", "Empowering AI Innovations", "Shaping a Sustainable Future"];

// Cycles the welcome lines. Server render and no-JS visitors see the first line.
function RotatingWelcome() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % WELCOME_LINES.length), 3500);
    return () => clearInterval(t);
  }, []);
  return (
    <p className="hero-welcome" aria-live="off">
      <span key={i} className="hero-welcome-line">
        {WELCOME_LINES[i]}
      </span>
    </p>
  );
}

const Home = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.4]);

  return (
    <div className="home-page-container" ref={containerRef}>
      {/* Animated Background */}
      <div className="home-bg-orb orb-1"></div>
      <div className="home-bg-orb orb-2"></div>
      <div className="home-bg-grid"></div>

      {/* Hero Section */}
      <motion.section className="hero-section" style={{ y: heroY }}>
        <motion.div className="hero-overlay" style={{ opacity: heroOpacity }}></motion.div>

        <div className="hero-content-wrapper">
          <div className="hero-text-content">
            <div className="hero-accent-line"></div>

            <RotatingWelcome />

            <h1 className="hero-title hero-title-static">
              Electronics, software and automation for electric vehicles.
            </h1>

            <p className="hero-description">
              Vehicle controllers, charging systems, connected-fleet software and factory
              automation, from one team.
            </p>

            <div className="hero-actions">
              <Link to="/products" className="cta-button">
                <span>Explore our products</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link to="/contact" className="hero-secondary-btn">
                Discuss your project
              </Link>
            </div>

            <div className="dpiit-badge">
              <span className="badge-text">DPIIT REGISTERED STARTUP</span>
            </div>
          </div>

          <motion.div
            className="hero-video-wrapper"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <div className="video-glow-effect"></div>
            <video src={heroVideo} autoPlay loop muted playsInline className="hero-video" aria-hidden="true" />
          </motion.div>
        </div>
      </motion.section>

      <div className="pp-scope home-sections">
        <Section
          eyebrow="The offering"
          title={
            <>
              One stack, from the vehicle <span className="pp-accent">to the decision</span>
            </>
          }
          lead="Intute.ai designs the electronics inside the vehicle, the link that carries its data, and the software that turns that data into action. The same team also automates the factory that builds it."
        >
          <Cards items={stack} cols={4} />
          <div style={{ marginTop: 28 }}>
            <Flow steps={readSendAct} />
          </div>
        </Section>

        <Section eyebrow="Products" title="Choose what your project needs" tint>
          <LinkCards items={productCards} cols={3} />
        </Section>

        <Section
          eyebrow="How it fits together"
          title="From the road to the decision"
          lead="Six steps, one team: what happens between a vehicle leaving the factory and a fleet manager deciding what to service."
        >
          <Cards items={story} cols={3} numbered />
        </Section>

        <Section eyebrow="Where it runs" title="Two-wheelers to excavators" tint>
          <div className="pp-split">
            <div>
              <p className="pp-lead" style={{ marginTop: 0 }}>
                The same controllers and cloud platform run electric two- and three-wheelers,
                and fleets of electric loaders, excavators and forklifts.
              </p>
              <List
                items={[
                  "Android apps for 2W and 3W riders on Google Play",
                  "Fleet dashboards for vehicles and site machines",
                  "White-label delivery under the customer's own brand",
                ]}
              />
              <div className="pp-actions">
                <Link className="pp-btn pp-btn-ghost" to="/products/telematics">
                  See the dashboard and app
                </Link>
              </div>
            </div>
            <div className="pp-grid" style={{ gap: 16 }}>
              <Shot src={fleetMap} alt="Fleet map showing vehicles online and offline" caption="Fleet map. Demo data." />
              <Shot src={equipFleet} alt="Fleet table of an electric loader, excavator and forklift" caption="Machine fleet overview. Demo data." />
            </div>
          </div>
        </Section>

        <Section eyebrow="AI analytics" title="Know which vehicle needs attention">
          <div className="pp-card">
            <span className="pp-card-kicker">
              Charge-time prediction <span className="pp-pill pp-pill-outline">In development</span>
            </span>
            <div className="pp-stat-row" style={{ marginTop: 12 }}>
              <div>
                <div className="pp-stat pp-accent">81.1%</div>
                <p>of charge-time predictions within 10% of the actual time.</p>
              </div>
              <div>
                <div className="pp-stat">32.1%</div>
                <p>for a simple charging-rate estimate on the same charges.</p>
              </div>
              <div>
                <div className="pp-stat">14 days</div>
                <p>Risk outlook that ranks vehicles and suggests what to check.</p>
              </div>
            </div>
            <p className="pp-note">
              Model in testing; figures from our test data.{" "}
              <Link to="/products/telematics">How the analytics work</Link>.
            </p>
          </div>
        </Section>
      </div>

      {/* Partners Section */}
      <section className="partners-section">
        <div className="partners-container">
          <div className="partners-glow"></div>

          <p className="partners-text">
            Built with technology from <strong>NVIDIA</strong> and <strong>OpenCV</strong> for
            computer vision and embedded AI, alongside our own controllers, firmware and cloud
            software.
          </p>

          <div className="partners-logos">
            <div className="logo-wrapper">
              <img src={nvidia} alt="NVIDIA" className="partner-logo" loading="lazy" />
            </div>
            <div className="logo-wrapper">
              <img src={opencv} alt="OpenCV" className="partner-logo" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      <div className="pp-scope">
        <Cta
          title="Tell us about your vehicle or your production line"
          text="Ask for a quote, a datasheet or a dashboard demo. We reply from info@intute.in."
        />
      </div>
    </div>
  );
};

export default Home;
