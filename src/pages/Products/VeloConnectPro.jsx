import { Link } from "react-router-dom";
import { Page, Hero, Section, Cards, SpecTable, Cta } from "../../components/Product/ProductKit";
import proImg from "../../assets/upgrade/pro.webp";

const specs = [
  ["Connector", "64 pin"],
  ["Supply", "7–29 V DC"],
  ["CAN", "2 buses: CAN0 at 5 Mbit/s, CAN1 at 1 Mbit/s"],
  ["Digital inputs", "16 × 0–80 V"],
  ["Analog inputs", "4 × 0–10 V"],
  ["Analog outputs", "4 × 0–10 V"],
  ["Temperature", "2 × KTY sensor inputs"],
  ["Motor control", "2 PWM channels with speed feedback"],
  ["Power outputs", "8 high-side outputs, 5 A each (30 A total), 7 with PWM, with current and fault monitoring"],
  ["Other interfaces", "LIN, RS-232, USB-to-UART"],
  ["Protection", "Digital and analog inputs protected against short to battery and short to ground"],
];

const compare = [
  ["Connector", "24 pin", "64 pin"],
  ["Supply", "12 V (15 V max)", "7–29 V DC"],
  ["CAN", "1 bus, 1 Mbit/s", "CAN0 5 Mbit/s, CAN1 1 Mbit/s"],
  ["Digital inputs (0–80 V)", "11", "16"],
  ["Analog inputs", "1 × 0–5 V", "4 × 0–10 V"],
  ["KTY temperature", "1", "2"],
  ["Motor control", "1 PWM output, tachometer input", "2 PWM channels, speed feedback"],
  ["Outputs", "1 isolated relay, 5 A at 30 V", "8 high-side, 5 A each, 30 A total; 7 with PWM"],
  ["Analog outputs", "—", "4 × 0–10 V"],
  ["Other interfaces", "5 V USB charging, 1 A", "LIN, RS-232, USB-to-UART"],
];

const uses = [
  { title: "Two CAN networks", text: "Keep the powertrain on one bus and the body or battery on the other, with one controller in between." },
  { title: "Switch and watch loads", text: "Eight protected high-side outputs drive lamps, contactors, pumps and fans, and report current and faults." },
  { title: "Loaders, carts and machines", text: "Enough inputs and outputs for off-highway machines, utility vehicles and production equipment." },
];

export default function VeloConnectPro() {
  return (
    <Page>
      <Hero
        eyebrow="VeloConnect VCU · Pro 64 pin"
        title={
          <>
            VeloConnect <span className="pp-accent">Pro</span>
          </>
        }
        lead="The larger VeloConnect controller. It connects to two CAN networks and switches multiple loads with current and fault monitoring."
        image={proImg}
        imageAlt="VeloConnect Pro 64-pin vehicle control unit in an aluminium enclosure"
        badges={["2 × CAN up to 5 Mbit/s", "16 × 80 V digital inputs", "8 × 5 A high-side outputs", "7–29 V supply"]}
        actions={
          <>
            <Link className="pp-btn pp-btn-primary" to="/contact?interest=VeloConnect%20Pro">
              Ask for a quote
            </Link>
            <Link className="pp-btn pp-btn-ghost" to="/products/veloconnect-lite">
              Smaller vehicle? See Lite
            </Link>
          </>
        }
      />

      <Section eyebrow="Specifications" title="What the Pro connects to" tint>
        <SpecTable rows={specs} caption="VeloConnect Pro specifications" />
        <p className="pp-note">
          Full pinout and datasheet on request.{" "}
          <Link to="/contact?interest=VeloConnect%20Pro%20datasheet">Request the datasheet</Link>.
        </p>
      </Section>

      <Section eyebrow="Where it fits" title="For vehicles with more to control">
        <Cards items={uses} cols={3} />
      </Section>

      <Section eyebrow="Lite or Pro" title="One controller family. Choose your size." tint>
        <SpecTable head={["", "Lite", "Pro"]} rows={compare} caption="VeloConnect Lite and Pro compared" />
      </Section>

      <Cta
        title="Planning a vehicle or machine on the Pro?"
        text="Send us the CAN networks, signals and loads you need. We reply with a configuration and a quote."
        interest="VeloConnect Pro"
      />
    </Page>
  );
}
