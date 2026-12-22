import { Link } from "react-router-dom";
import { Page, Hero, Section, LinkCards, SpecTable, Cta } from "../../components/Product/ProductKit";
import { productCards } from "./productCards";

const pick = [
  ["You are building", "Start with"],
  ["A 2W or 3W, or a small 12 V machine", "VeloConnect Lite"],
  ["A vehicle with two CAN networks or many loads", "VeloConnect Pro"],
  ["A vehicle that fast-charges on CCS", "EVCC with a VeloConnect VCU"],
  ["A fleet you want to see and service on time", "Telematics module, app and dashboard"],
  ["A factory that runs on spreadsheets", "ERP CRM"],
  ["A production line for motors or EV parts", "Factory automation"],
];

export default function ProductsHub() {
  return (
    <Page>
      <Hero
        eyebrow="Products"
        title={
          <>
            One stack, from the vehicle <span className="pp-accent">to the decision</span>
          </>
        }
        lead="Controllers and charging in the vehicle, telematics to connect it, software and AI in the cloud, and automation on the line that builds it."
        actions={
          <Link className="pp-btn pp-btn-primary" to="/contact">
            Discuss your project
          </Link>
        }
      />

      <Section>
        <LinkCards items={productCards} cols={3} />
      </Section>

      <Section eyebrow="Where to start" title="Which product fits?" tint>
        <SpecTable head={pick[0]} rows={pick.slice(1)} caption="Which product fits your project" />
      </Section>

      <Cta
        title="Not sure which one you need?"
        text="Tell us about your vehicle or production line and we will suggest a setup."
      />
    </Page>
  );
}
