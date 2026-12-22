import { Link } from "react-router-dom";
import { Page, Hero, Section, Cards, Shot, Flow, List, Cta } from "../../components/Product/ProductKit";
import dashImg from "../../assets/upgrade/erp-dashboard.webp";
import enqImg from "../../assets/upgrade/erp-enquiries.webp";
import rawImg from "../../assets/upgrade/erp-raw-materials.webp";
import fgImg from "../../assets/upgrade/erp-finished-goods.webp";
import woImg from "../../assets/upgrade/erp-work-orders.webp";
import dispatchImg from "../../assets/upgrade/erp-dispatch.webp";
import erpCharts from "../../assets/upgrade/erp-test-charts.webp";

const modules = [
  { kicker: "Sales and CRM", title: "Enquiry to order", text: "Enquiries with lead status and due dates, quotations, proforma and customer invoices, and orders." },
  { kicker: "Purchase", title: "Buy and receive", text: "Suppliers, purchase orders, pending deliveries and purchase invoices." },
  { kicker: "Stores", title: "Know what is in stock", text: "Raw materials and finished goods with low-stock flags, stock history, price list and part drawings." },
  { kicker: "Production", title: "Plan and build", text: "Bills of material, work orders for each customer order, motor winding recipes and kit assembly." },
  { kicker: "Quality", title: "Inspect and test", text: "Goods receipt and QC, rejections and NCRs, PDI records and reports, and motor test results." },
  { kicker: "Dispatch", title: "Ship and track", text: "Delivery challans and dispatch tracking with docket numbers, from pending to delivered." },
  { kicker: "Service", title: "After the sale", text: "Repair records with photos at each stage, and customer queries until they are closed." },
  { kicker: "People", title: "HR", text: "Employees, attendance, activities and payslips, organised by department." },
];

const flow = [
  { title: "Enquiry and quotation", text: "An enquiry is followed up to a quotation, a proforma and a confirmed order." },
  { title: "Order, build and test", text: "The order becomes a work order; stores, production and quality work from the same record." },
  { title: "Dispatch and service", text: "Goods ship with a challan and a docket number, and every serial stays traceable for service." },
];

const platform = [
  { title: "Role-based access", text: "Each role (admin, sales, stores, design, production, quality, dispatch, HR, customer) sees only its own screens." },
  { title: "More than one company", text: "Run related companies in one system, each with its own data and document numbering." },
  { title: "Live updates", text: "Order and status changes reach every open screen in real time, with notifications." },
  { title: "Documents and reports", text: "Quotations, challans, PDI reports and purchase orders as PDFs, and scheduled email reports for managers." },
  { title: "AI assistant", text: "Ask questions about orders and stock in plain language." },
  { title: "Customer portal", text: "Customers sign in to follow their own orders and raise queries." },
];

export default function Erp() {
  return (
    <Page>
      <Hero
        eyebrow="ERP CRM"
        title={
          <>
            One ERP CRM, from <span className="pp-accent">enquiry to service</span>
          </>
        }
        lead="Our ERP CRM connects sales, purchase, stores, production, quality, dispatch, service and HR in one system. We built it, and it runs our own production line and our customers'."
        image={dashImg}
        imageAlt="ERP CRM dashboard with open orders, pending queries, low stock and dispatches"
        badges={["Sales and CRM", "Stores", "Production", "Quality and PDI", "Dispatch", "Service", "HR"]}
        actions={
          <>
            <Link className="pp-btn pp-btn-primary" to="/contact?interest=ERP">
              Book an ERP CRM demo
            </Link>
            <Link className="pp-btn pp-btn-ghost" to="/factory-automation">
              See it with motor testing
            </Link>
          </>
        }
      />

      <Section eyebrow="Modules" title="Everything a manufacturer runs on">
        <Cards items={modules} cols={4} />
      </Section>

      <Section eyebrow="One order, end to end" title="Every step updates the next" tint>
        <Flow steps={flow} />
        <div className="pp-grid pp-grid-2" style={{ marginTop: 36 }}>
          <Shot src={enqImg} alt="Enquiries list with lead status, stage and due date" caption="Enquiries with stage and due date. Demo data." width={1440} height={860} />
          <Shot src={woImg} alt="Work orders for each customer order with status" caption="Work orders by customer order. Demo data." width={1440} height={860} />
          <Shot src={rawImg} alt="Raw materials with stock and low-stock flags" caption="Raw materials with low-stock flags. Demo data." width={1440} height={860} />
          <Shot src={fgImg} alt="Finished goods stock with product codes and prices" caption="Finished goods stock. Demo data." width={1440} height={860} />
        </div>
        <div style={{ marginTop: 28 }}>
          <Shot src={dispatchImg} alt="Dispatch tracking with docket numbers and delivery status" caption="Dispatch tracking, from pending to delivered. Demo data." width={1440} height={640} />
        </div>
      </Section>

      <Section eyebrow="On the shop floor" title="Connected to the test bench">
        <div className="pp-split">
          <div>
            <p className="pp-lead" style={{ marginTop: 0 }}>
              Motor test benches run by a VeloConnect VCU write every result straight into the ERP CRM,
              against the motor's serial number, with approved pass and fail criteria.
            </p>
            <List
              items={[
                "Look up any serial to see every test run, newest first",
                "Criteria are versioned and approved before use",
                "A changed result needs a reason and an approver",
              ]}
            />
          </div>
          <Shot src={erpCharts} alt="Test record graphs in the ERP CRM: commanded versus actual speed, current versus speed" caption="A motor test record in the ERP CRM. Demo data." width={1138} height={400} />
        </div>
      </Section>

      <Section eyebrow="Platform" title="Built for how a factory works" tint>
        <Cards items={platform} cols={3} />
      </Section>

      <Cta
        title="See the ERP CRM on your own process"
        text="Tell us what you make, how many people use it and which modules matter most. We will walk you through a demo."
        interest="ERP"
        label="Book an ERP CRM demo"
      />
    </Page>
  );
}
