import { Link } from "react-router-dom";
import { Page, Hero, Section, Cards, Shot, Flow, List, Cta } from "../../components/Product/ProductKit";
import windingImg from "../../assets/upgrade/winding.webp";
import benchMonitor from "../../assets/upgrade/bench-monitor.webp";
import benchHome from "../../assets/upgrade/bench-home.webp";
import erpCharts from "../../assets/upgrade/erp-test-charts.webp";

const services = [
  { title: "PLC programming", text: "Control logic for production equipment, from a single station to a full line." },
  { title: "Winding machines", text: "Automated coil winding that communicates over CAN with the rest of the line." },
  { title: "Motor test benches", text: "Driven by a VeloConnect VCU, with every result logged to the ERP." },
];

const flow = [
  { title: "Operator", text: "Starts the test in a tablet app: picks the motor type, confirms the serial and runs the checklist." },
  { title: "VCU", text: "Runs the test bench through the approved test profile and streams speed, current and voltage." },
  { title: "ERP", text: "Records the result against the motor's serial number for production and quality." },
];

const quality = [
  { title: "Approved criteria", text: "Pass and fail limits are versioned and approved before they reach the bench." },
  { title: "Full traceability", text: "Look up any serial to see every test run, newest first, with its graphs." },
  { title: "Controlled corrections", text: "A changed result needs a reason and an approver, and the history is kept." },
];

export default function FactoryAutomation() {
  return (
    <Page>
      <Hero
        eyebrow="Factory automation"
        title={
          <>
            Automation for the machines that <span className="pp-accent">build EVs</span>
          </>
        }
        lead="Intute.ai programs PLCs and automates winding machines, motor test benches and other production equipment that communicates over CAN, and connects them to the ERP."
        image={windingImg}
        imageAlt="Close-up of copper windings on an electric motor stator"
        actions={
          <Link className="pp-btn pp-btn-primary" to="/contact?interest=Factory%20automation">
            Discuss your line
          </Link>
        }
      />

      <Section eyebrow="What we automate" title="From one station to the whole line">
        <Cards items={services} cols={3} />
      </Section>

      <Section eyebrow="Motor testing with ERP" title="Every motor tested, every result recorded" tint>
        <Flow steps={flow} />
        <div className="pp-grid pp-grid-2" style={{ marginTop: 36 }}>
          <Shot src={benchHome} alt="Motor test tablet app home screen for operators" caption="Operator app on the bench tablet. Demo data." width={1200} height={750} />
          <Shot src={benchMonitor} alt="Live speed, current and voltage graphs during a motor test" caption="Live monitoring during a test. Demo data." width={1200} height={750} />
        </div>
      </Section>

      <Section eyebrow="In the ERP" title="Quality you can trace">
        <div className="pp-split">
          <div>
            <List items={quality} />
          </div>
          <Shot src={erpCharts} alt="ERP test record graphs: commanded versus actual speed and current versus speed" caption="A test record in the ERP: commanded vs actual speed, current vs speed. Demo data." width={1138} height={400} />
        </div>
      </Section>

      <Cta
        title="Tell us about your production line"
        text="What it builds, the machines on it and what you want to measure or automate."
        interest="Factory automation"
      />
    </Page>
  );
}
