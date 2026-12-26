import type { Metadata } from "next";
import Link from "next/link";
import { AskBand, PageHead, Pending } from "@/components/ui";
import { company, showLeadership } from "@/content";
import { isIndexable } from "@/lib/site-mode";

export const metadata: Metadata = { title: "About", description: "Echo Group of Companies is a construction and engineering company based in Monrovia, Liberia.", alternates: { canonical: "/about" } };

const values = [
  ["Quality and precision", "Plan the work carefully, then check that materials and workmanship meet the agreed requirements."],
  ["Safety and responsibility", "Put site-specific safety planning, supervision and protective measures first."],
  ["Communication and delivery", "Coordinate teams, report milestones and record progress throughout construction."],
];

export default function About() {
  return (
    <>
      <PageHead title={company.motto} photo="supervision">Echo Group of Companies is {company.liberianOwned && "a Liberian-owned company "}based in Monrovia, Liberia. We focus on building works, civil works and project planning.</PageHead>
      <section className="band two">
        <h2>Practical construction, carefully run</h2>
        <div className="st">
          <p className="lead">We approach construction with attention to planning, coordination and quality workmanship. Good delivery depends on a clear scope, suitable resources and active oversight.</p>
          <p>Our services cover construction and related engineering support, including site preparation, building works, renovation and project scheduling. We assess each assignment against its own technical and commercial requirements.</p>
          <p>We aim to build lasting relationships with clients, partners and communities by communicating clearly and taking our responsibilities seriously.</p>
          {!company.liberianOwned && <Pending>Echo to confirm it is Liberian-owned, so this page can say so.</Pending>}
          {showLeadership() && <Link href="/leadership">Meet our leadership</Link>}
          <Link href="/health-safety">Our health and safety approach</Link>
        </div>
      </section>
      <section className="band stone"><h2>How we approach every project</h2><div className="three">{values.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div></section>
      {company.profile ? (
        <section className="band two"><div className="st"><h2>Company profile</h2><p>A short introduction to Echo for partners, clients and procurement teams.</p></div><div style={{ alignSelf: "center" }}><a className="btn" href={company.profile} download>Download our profile (PDF)</a></div></section>
      ) : !isIndexable() && (
        <section className="band"><div className="st"><h2>Company profile</h2><Pending>Echo to supply its company profile as a PDF. A download button will appear here, on the Projects page and in the footer.</Pending></div></section>
      )}
      <AskBand />
    </>
  );
}
