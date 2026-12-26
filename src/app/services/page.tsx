import type { Metadata } from "next";
import Link from "next/link";
import { AskBand, PageHead, Photo } from "@/components/ui";
import { services } from "@/content";
import { quoteLink } from "@/lib/enquiry";

export const metadata: Metadata = { title: "Construction services", description: "Planning, earthworks, building construction, civil works, renovation and site supervision in Liberia.", alternates: { canonical: "/services" } };

export default function Services() {
  return (
    <>
      <PageHead title="Construction and engineering services" photo="team">Capabilities, timelines and prices are confirmed when we evaluate your project.</PageHead>
      <section className="band">
        {services.map((s) => (
          <div className="sv" key={s.photo}>
            <div className="st"><h2>{s.fullTitle}</h2><p>{s.full}</p><Link href={quoteLink({ type: s.type })} prefetch={false}>Ask about {s.fullTitle.toLowerCase()}</Link></div>
            <Photo id={s.photo} sizes="(max-width: 860px) 100vw, 620px" />
          </div>
        ))}
      </section>
      <AskBand />
    </>
  );
}
