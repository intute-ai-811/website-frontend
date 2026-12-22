import { Link } from "react-router-dom";
import { Page, Hero, Section, Cards, Shot, List, Cta, StoreLinks } from "../../components/Product/ProductKit";
import moduleImg from "../../assets/upgrade/telematics-module.webp";
import fleetMap from "../../assets/upgrade/dash-fleet-map.webp";
import liveCharts from "../../assets/upgrade/dash-live-charts.webp";
import motorImg from "../../assets/upgrade/dash-motor.webp";
import logsImg from "../../assets/upgrade/dash-logs.webp";
import appImg from "../../assets/upgrade/app-fleet.webp";
import aiChanged from "../../assets/upgrade/ai-what-changed.webp";
import aiTemp from "../../assets/upgrade/ai-temp-hours.webp";
import aiFindings from "../../assets/upgrade/ai-findings.webp";
import aiCharge from "../../assets/upgrade/ai-charge-prediction.webp";
import equipFleet from "../../assets/upgrade/equip-fleet.webp";
import equipLive from "../../assets/upgrade/equip-live.webp";

const module = [
  { title: "CAN data", text: "Battery current, motor speed and temperature from the same moment, so a fault can be traced to its cause." },
  { title: "Connectivity", text: "LTE on the road; Wi-Fi and Ethernet at a depot or fixed installation. Data streams every few seconds." },
  { title: "Alerts", text: "Flags changes in operating patterns so teams can plan maintenance before a breakdown." },
];

const dashboard = [
  { title: "Fleet map", text: "Every vehicle on one map: online, offline or charging, with last-seen time." },
  { title: "Live charts", text: "Power, speed, torque and current as the vehicle runs." },
  { title: "Fault history", text: "Each fault with when it started and when it cleared." },
  { title: "Raw data export", text: "Every logged signal, ready for engineering analysis." },
];

const ai = [
  { title: "Daily sensor check", text: "Readings that cannot be right are flagged every day, never hidden." },
  { title: "Ranges that keep up", text: "Normal ranges are re-learned weekly. Small, steady changes are accepted automatically; larger ones wait for an engineer to approve." },
  { title: "14-day risk outlook", text: "Vehicles are ranked by risk, with the check most likely to help, such as the motor cooling system." },
];

export default function Telematics() {
  return (
    <Page>
      <Hero
        eyebrow="Telematics · App · Dashboard · AI"
        title={
          <>
            Every vehicle, <span className="pp-accent">online</span>
          </>
        }
        lead="The telematics module sends vehicle and battery data from the CAN bus to the cloud. Riders see it in the app, fleet teams see it on the dashboard, and AI shows what to service and when."
        image={moduleImg}
        imageAlt="VeloConnect telematics module with cable gland"
        badges={["CAN to LTE, Wi-Fi, Ethernet", "Live fleet dashboard", "Android apps for 2W and 3W", "AI risk outlook"]}
        actions={
          <>
            <Link className="pp-btn pp-btn-primary" to="/contact?interest=Telematics%20and%20fleet%20dashboard">
              Book a dashboard demo
            </Link>
            <a className="pp-btn pp-btn-ghost" href="https://analytics.intute.in/" target="_blank" rel="noopener noreferrer">
              Open the EV portal
            </a>
          </>
        }
      />

      <Section eyebrow="Telematics module" title="From the CAN bus to the cloud">
        <Cards items={module} cols={3} />
      </Section>

      <Section eyebrow="Fleet dashboard" title="Fleets see everything" lead="One place for every vehicle: where it is, how it is running and what went wrong." tint>
        <div className="pp-grid pp-grid-2">
          <Shot src={fleetMap} alt="Fleet map with vehicles marked online and offline" caption="Fleet map. Demo data." />
          <Shot src={liveCharts} alt="Live charts of power, speed, torque and current" caption="Live charts. Demo data." />
        </div>
        <div style={{ marginTop: 28 }}>
          <Cards items={dashboard} cols={4} />
        </div>
        <div className="pp-grid pp-grid-2" style={{ marginTop: 28 }}>
          <Shot src={motorImg} alt="Motor analytics with daily summaries" caption="Motor analytics. Demo data." />
          <Shot src={logsImg} alt="Raw telemetry log table ready for export" caption="Raw data log and export. Demo data." />
        </div>
      </Section>

      <Section eyebrow="Beyond the road" title="Loaders, excavators and forklifts too">
        <div className="pp-split">
          <div>
            <p className="pp-lead" style={{ marginTop: 0 }}>
              The same platform runs fleets of electric construction and material-handling
              machines, delivered under the customer's own brand.
            </p>
            <List
              items={[
                "Operating hours, energy used and kWh per hour for each machine",
                "Live battery, BMS, charger, motor and controller data",
                "Live tracking and a fleet map for every site",
              ]}
            />
          </div>
          <div className="pp-grid" style={{ gap: 16 }}>
            <Shot src={equipFleet} alt="Fleet table of electric loader, excavator and forklift" caption="Machine fleet overview. Demo data." />
            <Shot src={equipLive} alt="Live battery and motor data for an electric loader" caption="Live machine data. Demo data." />
          </div>
        </div>
      </Section>

      <Section eyebrow="Rider app" title="Riders see range" tint>
        <div className="pp-split pp-split-reverse">
          <div>
            <p className="pp-lead" style={{ marginTop: 0 }}>
              The VeloConnect app shows speed, range and battery charge, plus cell voltages and
              motor temperature. Faults show up on the phone as they happen.
            </p>
            <StoreLinks />
          </div>
          <figure className="pp-shot">
            <div className="pp-shot-frame">
              <img src={appImg} alt="VeloConnect app and fleet overview screens" loading="lazy" decoding="async" width="1400" height="686" />
            </div>
            <figcaption>App and fleet overview. Demo data.</figcaption>
          </figure>
        </div>
      </Section>

      <Section
        eyebrow="AI analytics"
        title="Know which vehicle needs attention"
        lead="VeloConnect compares each vehicle against its own normal and against the fleet, then says what changed, which vehicle stands out and what to check."
      >
        <div className="pp-grid" style={{ gap: 44 }}>
          <div className="pp-stack">
            <div>
              <h3 className="pp-h3">What changed this week</h3>
              <p className="pp-lead" style={{ marginTop: 10 }}>
                Every week, each vehicle is compared with its own previous four weeks: idle time,
                fault rates and sessions outside the normal band.
              </p>
            </div>
            <Shot src={aiChanged} alt="Weekly summary of what changed for each vehicle" caption="Weekly changes. Sample data." width={1540} height={275} />
          </div>

          <div className="pp-stack">
            <div>
              <h3 className="pp-h3">Which vehicle stands out</h3>
              <p className="pp-lead" style={{ marginTop: 10 }}>
                Hours above temperature limits, side by side. In this sample one motor spent 34
                hours above 80 °C while the rest stayed under one hour: a maintenance conversation,
                backed by data.
              </p>
            </div>
            <Shot src={aiTemp} alt="Table of hours above temperature limits by vehicle, one motor highlighted at 34 hours above 80 °C" caption="Hours above temperature limits. Sample data." width={1540} height={305} />
          </div>

          <div className="pp-stack">
            <div>
              <h3 className="pp-h3">What to check</h3>
              <p className="pp-lead" style={{ marginTop: 10 }}>
                Each finding says what we see, the possible explanations and a concrete check for
                the service team, such as testing high-voltage insulation.
              </p>
            </div>
            <Shot src={aiFindings} alt="Finding with possible explanations and a suggested check" caption="Findings with a suggested check. Sample data." width={1555} height={415} />
          </div>
        </div>

        <div style={{ marginTop: 36 }}>
          <Cards items={ai} cols={3} />
        </div>

        <div className="pp-card" style={{ marginTop: 28 }}>
          <span className="pp-card-kicker">
            Charge-time prediction <span className="pp-pill pp-pill-outline">In development</span>
          </span>
          <div className="pp-stat-row" style={{ marginTop: 12 }}>
            <div>
              <div className="pp-stat pp-accent">81.1%</div>
              <p>of charge-time predictions land within 10% of the actual time.</p>
            </div>
            <div>
              <div className="pp-stat">32.1%</div>
              <p>for a simple charging-rate estimate on the same charges.</p>
            </div>
            <div>
              <div className="pp-stat">Leans long</div>
              <p>The model's peak sits just before zero on purpose, so a vehicle is more often ready a little early than late.</p>
            </div>
          </div>
          <div style={{ marginTop: 24, maxWidth: 900 }}>
            <Shot src={aiCharge} alt="Histogram of prediction error for the model against a simple rate, and charging curves for two battery packs" caption="Prediction error (bars: our model; outline: simple rate) and how a charge behaves. Test data." width={1240} height={844} />
          </div>
          <p className="pp-note">Model in testing. Figures from our test data; results will vary by fleet.</p>
        </div>
      </Section>

      <Cta
        title="Want your fleet on one screen?"
        text="Tell us the vehicles, how many there are and what you want to track. We will set up a demo on sample data."
        interest="Telematics and fleet dashboard"
        label="Book a demo"
      />
    </Page>
  );
}
