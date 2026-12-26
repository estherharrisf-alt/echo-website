import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortArt } from "@/components/port-art";
import { PageHead, Pending } from "@/components/ui";
import { company, showClearing } from "@/content";
import { quoteLink } from "@/lib/enquiry";

export const metadata: Metadata = { title: "Clearing and forwarding", description: "Clearing and forwarding in Liberia: shipping documents, duties and charges, release and delivery.", alternates: { canonical: "/clearing-forwarding" } };

const work = [
  ["Shipping documents", "We go through what your shipment needs, collect the documents and tell you what is missing."],
  ["Duties and charges", "We set out the duties, port charges and transport costs, and our service fee, so you can see what you are paying for."],
  ["Release and delivery", "We follow the shipment through clearance and arrange transport to your site or store."],
];
const steps = [
  ["Documents received", "You send the papers and the arrival details."],
  ["Declaration lodged", "The goods are declared to customs."],
  ["Duty paid", "Duties and port charges are settled."],
  ["Released", "The goods are cleared to leave the port."],
  ["Delivered", "Your goods reach the agreed address."],
];
const bring = ["What the goods are, and roughly how much", "The vessel or flight, and the expected arrival date", "The bill of lading or airway bill, if you have it", "The commercial invoice and packing list", "Where you want the goods delivered"];
const ask = quoteLink({ type: "clearing", message: "Goods: \nVessel or flight: \nExpected arrival: \nDocuments I have: \n" });

export default function ClearingForwarding() {
  if (!showClearing()) notFound();
  return (
    <>
      <PageHead title="Clearing and forwarding" art={<PortArt />}>We help move your goods from arrival in Liberia to your door, with the documents and charges kept in order.</PageHead>
      <section className="band">
        {!company.clearingConfirmed && <div style={{ marginBottom: 40 }}><Pending>Echo to confirm it offers this service and to approve the wording on this page. It stays hidden on the live site until then.</Pending></div>}
        <h2>What we take care of</h2>
        <div className="three">{work.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
      </section>
      <section className="band navy">
        <h2>How a shipment moves</h2>
        <ol className="steps">{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
      </section>
      <section className="band two">
        <div className="st">
          <h2>What to send us</h2>
          <p>You don’t need everything to get started. Send what you have, and we will tell you what else is needed.</p>
          <Link className="btn" prefetch={false} href={ask}>Ask about a shipment</Link>
        </div>
        <ul className="plain">{bring.map((b) => <li key={b}>{b}</li>)}</ul>
      </section>
    </>
  );
}
