import type { Metadata } from "next";
import { AskBand, PageHead } from "@/components/ui";
import { company } from "@/content";

export const metadata: Metadata = { title: "About", description: "Echo Group of Companies is a construction and engineering company based in Monrovia, Liberia.", alternates: { canonical: "/about" } };

const values = [
  ["Quality and precision", "Plan the work carefully, then check that materials and workmanship meet the agreed requirements."],
  ["Safety and responsibility", "Put site-specific safety planning, supervision and protective measures first."],
  ["Communication and delivery", "Coordinate teams, report milestones and record progress throughout construction."],
];

export default function About() {
  return (
    <>
      <PageHead title={company.motto} photo="supervision">Echo Group of Companies is based in Monrovia, Liberia. We focus on building works, civil works and project planning.</PageHead>
      <section className="band two">
        <h2>Practical construction, carefully run</h2>
        <div className="st">
          <p className="lead">We approach construction with attention to planning, coordination and quality workmanship. Good delivery depends on a clear scope, suitable resources and active oversight.</p>
          <p>Our services cover construction and related engineering support, including site preparation, building works, renovation and project scheduling. We assess each assignment against its own technical and commercial requirements.</p>
          <p>We aim to build lasting relationships with clients, partners and communities by communicating clearly and taking our responsibilities seriously.</p>
        </div>
      </section>
      <section className="band stone"><h2>How we approach every project</h2><div className="three">{values.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div></section>
      <AskBand />
    </>
  );
}
