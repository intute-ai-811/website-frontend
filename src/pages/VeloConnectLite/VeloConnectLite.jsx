import { Link } from "react-router-dom";
import { Page, Hero, Section, Cards, SpecTable, List, Cta, StoreLinks } from "../../components/Product/ProductKit";
import liteImg from "../../assets/upgrade/lite.webp";
import appImg from "../../assets/upgrade/app-fleet.webp";
import demoVideo from "../../assets/veloconnect_lite.mp4";

const specs = [
  ["Connector", "24 pin"],
  ["Processor", "ESP32-C3"],
  ["Supply", "12 V (15 V max)"],
  ["CAN", "1 bus, 1 Mbit/s"],
  ["Digital inputs", "11 × 0–80 V, trigger at 6–8 V"],
  ["Analog input", "1 × 0–5 V"],
  ["Temperature", "1 × KTY sensor input"],
  ["Motor control", "1 × PWM output (BLDC, 10–30 kHz) with tachometer input"],
  ["Output", "1 × isolated relay, 5 A at 30 V"],
  ["Other interfaces", "5 V USB charging (1 A), USB-to-UART"],
  ["Protection", "Digital and analog inputs protected against short to battery and short to ground"],
];

const uses = [
  { title: "2W and 3W vehicle control", text: "Reads the key, switches and throttle signals and runs the vehicle logic over one CAN bus." },
  { title: "Fans, pumps and auxiliaries", text: "Drives a BLDC fan or pump by PWM and reads its speed back from the tachometer input." },
  { title: "Test benches and small machines", text: "Acts as a compact controller for benches and fixtures. Our motor test benches run on a VeloConnect VCU." },
];

const app = [
  "Pair over Bluetooth for setup and diagnostics",
  "Read battery and sensor data from the CAN bus",
  "Live speed, range, state of charge, cell voltages and motor temperature",
  "Live charts and fault indicators",
  "Export data for service teams",
];

export default function VeloConnectLite() {
  return (
    <Page>
      <Hero
        eyebrow="VeloConnect VCU · Lite 24 pin"
        title={
          <>
            VeloConnect <span className="pp-accent">Lite</span>
          </>
        }
        lead="A compact vehicle control unit for a 12 V vehicle on a single CAN bus. It reads switches and sensors, drives a motor and a load, and connects to the VeloConnect app."
        image={liteImg}
        imageAlt="VeloConnect Lite 24-pin vehicle control unit in a black enclosure"
        badges={["11 × 80 V digital inputs", "CAN 1 Mbit/s", "5 A isolated relay", "12 V supply"]}
        actions={
          <>
            <Link className="pp-btn pp-btn-primary" to="/contact?interest=VeloConnect%20Lite">
              Ask for a quote
            </Link>
            <Link className="pp-btn pp-btn-ghost" to="/products/veloconnect-pro">
              Need more I/O? See Pro
            </Link>
          </>
        }
      />

      <Section eyebrow="Specifications" title="What the Lite connects to" tint>
        <SpecTable rows={specs} caption="VeloConnect Lite specifications" />
        <p className="pp-note">
          Full pinout and datasheet on request.{" "}
          <Link to="/contact?interest=VeloConnect%20Lite%20datasheet">Request the datasheet</Link>.
        </p>
      </Section>

      <Section eyebrow="Where it fits" title="Built for small vehicles and machines">
        <Cards items={uses} cols={3} />
      </Section>

      <Section eyebrow="Companion app" title="Set up and check the vehicle from a phone" tint>
        <div className="pp-split">
          <div>
            <p className="pp-lead" style={{ marginTop: 0 }}>
              The VeloConnect app talks to the controller over Bluetooth. Riders see range and
              charge; technicians see cell voltages, temperatures and faults.
            </p>
            <List items={app} />
            <StoreLinks />
          </div>
          <figure className="pp-shot">
            <div className="pp-shot-frame">
              <img src={appImg} alt="VeloConnect app and fleet dashboard screens with demo data" loading="lazy" decoding="async" width="1400" height="686" />
            </div>
            <figcaption>App and fleet dashboard. Demo data.</figcaption>
          </figure>
        </div>
      </Section>

      <Section eyebrow="Video" title="See it working">
        <div className="pp-shot-frame" style={{ maxWidth: 860, margin: "0 auto" }}>
          <video
            controls
            playsInline
            preload="none"
            style={{ width: "100%", maxHeight: "70vh", display: "block", background: "#000" }}
            aria-label="VeloConnect Lite demo video"
          >
            <source src={demoVideo} type="video/mp4" />
          </video>
        </div>
      </Section>

      <Cta
        title="Putting the Lite in your vehicle?"
        text="Tell us the vehicle, the signals you need to read and the loads you need to drive. We reply with a configuration and a quote."
        interest="VeloConnect Lite"
      />
    </Page>
  );
}
