import type { Metadata } from "next";
import { QuoteForm } from "@/components/quote-form";
import { PageHead, Pending } from "@/components/ui";
import { company, showClearing } from "@/content";
import { FIELDS, PROJECT_TYPES } from "@/lib/enquiry";

export const metadata: Metadata = { title: "Get a quote", description: "Tell Echo Group of Companies about your construction or engineering project in Liberia.", alternates: { canonical: "/contact" } };

export default async function Contact({ searchParams }: PageProps<"/contact">) {
  const q = await searchParams;
  // Only these three answers can be filled in from a link.
  const prefill = Object.fromEntries(["type", "location", "message"].map((k) => {
    const v = q[k];
    return [k, typeof v === "string" ? v.slice(0, FIELDS.find((f) => f.name === k)!.max) : ""];
  }));
  if (!Object.hasOwn(PROJECT_TYPES, prefill.type!)) prefill.type = "";
  const digits = (n: string) => n.replace(/[^\d]/g, "");
  const none = !company.phone && !company.whatsapp && !company.email;
  return (
    <>
      <PageHead title="Tell us about your project">Share the location, the scope and your preferred timing. We welcome project, tender and capability enquiries.</PageHead>
      <section className="band est" style={{ marginTop: 0 }}>
        <QuoteForm prefill={prefill} whatsapp={company.whatsapp} types={Object.entries(PROJECT_TYPES).filter(([k]) => k !== "clearing" || showClearing())} key={JSON.stringify(prefill)} />
        <div className="st">
          <h2 style={{ fontSize: 30 }}>Monrovia office</h2>
          <p>{company.address[0]}<br />{company.address[1]}</p>
          <p>Please arrange an appointment before visiting.</p>
          {!none && <>
            <h3 style={{ marginTop: 14 }}>Contact us directly</h3>
            {company.phone && <p>Phone: <a href={`tel:+${digits(company.phone)}`}>{company.phone}</a></p>}
            {company.whatsapp && <p>WhatsApp: <a href={`https://wa.me/${digits(company.whatsapp)}`}>{company.whatsapp}</a></p>}
            {company.email && <p>Email: <a href={`mailto:${company.email}`}>{company.email}</a></p>}
          </>}
          {none && <Pending>Echo to supply its phone, WhatsApp and email.</Pending>}
          <h3 style={{ marginTop: 14 }}>Facebook</h3>
          <a href={company.facebook}>Echo Group of Companies on Facebook</a>
        </div>
      </section>
    </>
  );
}
