import { Link } from "react-router-dom";
import { Page, Hero, Section, Cards, SpecTable, Cta } from "../../components/Product/ProductKit";
import evccImg from "../../assets/upgrade/evcc.webp";

const specs = [
  ["Charging standard", "CCS"],
  ["Protocols", "DIN 70121 and ISO 15118, tested for compliance with CCS EV chargers"],
  ["Power flow", "Charging and vehicle-to-grid (V2G)"],
  ["Vehicle side", "ISO 11898 CAN; RS-232 for control and monitoring"],
  ["Inlet", "Operates the charging inlet lock"],
  ["Supply", "9–16 V DC (12 V version) or 18–35 V DC (24 V version)"],
  ["Operating temperature", "−40 °C to +85 °C"],
];

const points = [
  { title: "Talks to the charger", text: "Handles the CCS conversation with the charging station, so the charger knows what the battery needs." },
  { title: "Talks to the vehicle", text: "Passes charging status and limits to the VCU and battery system over CAN." },
  { title: "Ready for V2G", text: "Supports energy flowing back from the vehicle to the grid where the charger and site allow it." },
];

export default function Evcc() {
  return (
    <Page>
      <Hero
        eyebrow="Charging · EVCC"
        title={
          <>
            Fluent in <span className="pp-accent">CCS charging</span>
          </>
        }
        lead="The Electric Vehicle Communication Controller lets the vehicle exchange charging data with a CCS charging station, including vehicle-to-grid (V2G)."
        image={evccImg}
        imageAlt="EVCC electric vehicle communication controller"
        badges={["DIN 70121", "ISO 15118", "V2G", "12 V and 24 V versions"]}
        actions={
          <Link className="pp-btn pp-btn-primary" to="/contact?interest=EVCC">
            Ask about EVCC
          </Link>
        }
      />

      <Section eyebrow="What it does" title="The link between the vehicle and the charger">
        <Cards items={points} cols={3} />
      </Section>

      <Section eyebrow="Specifications" title="Key specifications" tint>
        <SpecTable rows={specs} caption="EVCC key specifications" />
        <p className="pp-note">
          Interface details are shared with project partners.{" "}
          <Link to="/contact?interest=EVCC%20datasheet">Request the datasheet</Link>.
        </p>
      </Section>

      <Cta
        title="Adding CCS charging to your vehicle?"
        text="Tell us the battery voltage, the charging power you are aiming for and the vehicle's CAN setup."
        interest="EVCC"
      />
    </Page>
  );
}
