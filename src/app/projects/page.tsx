import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AskBand, PageHead } from "@/components/ui";
import { company, projects } from "@/content";
import { quoteLink } from "@/lib/enquiry";

export const metadata: Metadata = { title: "Projects", description: "Construction projects by Echo Group of Companies.", alternates: { canonical: "/projects" } };

export default function Projects() {
  if (projects.length) {
    return (
      <>
        <PageHead title="Construction projects">Each project here was approved by the Echo team before it was published.</PageHead>
        <section className="band two">
          {projects.map((p) => (
            <article className="sheet" key={p.name}>
              <Image src={p.photo} alt={p.alt} sizes="(max-width: 860px) 100vw, 600px" style={{ width: "100%", height: "auto", aspectRatio: "16/9", objectFit: "cover" }} />
              <h2 style={{ fontSize: 26, padding: "20px 22px 0" }}>{p.name}</h2>
              <dl>{([["Location", p.location], ["Type of work", p.work], ["What Echo delivered", p.delivered], ["Completed", p.completed]] as const).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            </article>
          ))}
        </section>
        <AskBand />
      </>
    );
  }
  return (
    <>
      <PageHead title="Construction projects">Our portfolio is being prepared. Each project is added once the Echo team has approved its photographs and details.</PageHead>
      <section className="band two">
        <div className="st">
          <h2>What each project will show</h2>
          <p>Photographs of the work itself, a verified description, and the details you need to judge whether our experience fits your job.</p>
          <p>Need this information now, for a tender or a shortlist? Ask us for relevant experience and capability information directly.</p>
          <Link className="btn" prefetch={false} href={quoteLink({ type: "other", message: "Please send your relevant experience and capability information.\n" })}>Request capability information</Link>
          {company.profile && <a href={company.profile} download>Download our company profile (PDF)</a>}
        </div>
        <div className="sheet">
          <div>Project photograph</div>
          <dl>{["Project name and location", "Type of work", "What Echo delivered", "Completed"].map((k) => <div key={k}><dt>{k}</dt><dd>To be published</dd></div>)}</dl>
        </div>
      </section>
    </>
  );
}
