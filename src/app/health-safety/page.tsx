import type { Metadata } from "next";
import { AskBand, PageHead } from "@/components/ui";

export const metadata: Metadata = { title: "Health and safety", description: "How Echo Group of Companies approaches site safety, protective equipment, quality inspections and reporting.", alternates: { canonical: "/health-safety" } };

const principles = [
  ["Site safety briefings", "Explain hazards and protective measures before work begins."],
  ["Personal protective equipment", "Match protective equipment to the task and the site conditions."],
  ["Quality inspections", "Inspect works, materials and progress against the agreed specifications."],
  ["Project reporting", "Keep everyone involved informed about progress, risks and changes."],
];

export default function HealthSafety() {
  return (
    <>
      <PageHead title="Health and safety" photo="hardHat">We prioritise safe work practices, clear supervision and practical quality checks.</PageHead>
      <section className="band">
        <h2>Safety, quality and accountability on every site</h2>
        <p className="lead" style={{ marginTop: 18 }}>Every project needs procedures and oversight that suit its own site.</p>
        <div className="four">{principles.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
      </section>
      <AskBand />
    </>
  );
}
