import type { Metadata } from "next";
import Link from "next/link";
import { CostPreview } from "@/components/cost-calculator";
import { PortArt } from "@/components/port-art";
import { HeroScene } from "@/components/hero-scene";
import { ServiceList } from "@/components/service-list";
import { AskBand, Bars, Pending, Photo } from "@/components/ui";
import { company, faq, projects, services, showClearing } from "@/content";
import { scene } from "@/lib/scene";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="txt">
          <h1>You dream it. We build it.</h1>
          <p className="lead">Construction and engineering from Monrovia, built on careful planning, strong workmanship and responsible delivery.</p>
          <div className="row"><Link className="btn" href="/contact">Get a quote</Link><Link className="btn line" href="/services">See our services</Link></div>
        </div>
        <HeroScene plan={scene("plan")} built={scene("built")} />
      </section>
      <section className="band">
        <h2>From first drawing to final finish</h2>
        <ServiceList items={services.map((s) => ({ title: s.title, text: s.short, marker: <Bars />, photo: <Photo id={s.photo} sizes="(max-width: 860px) 100vw, 50vw" /> }))} />
      </section>
      <section className="band stone">
        <h2>What would your building cost?</h2>
        <p className="lead" style={{ marginTop: 16 }}>Choose a type, size and finish for a first budget range in US dollars.</p>
        <CostPreview />
        <div className="solarline">
          <div className="st" style={{ gap: 10 }}><h3 style={{ fontSize: 28 }}>Planning for solar too?</h3><p>List your appliances to estimate the panels, inverter and battery you would need.</p></div>
          <div><Link className="btn line" href="/solar-inverter-calculator">Open the solar calculator</Link></div>
        </div>
      </section>
      {showClearing() && (
        <section className="split flip">
          <div className="pad">
            <h2>Goods on the way to Liberia?</h2>
            <p className="lead">Our clearing and forwarding service handles the documents, duties and transport, from arrival to delivery.</p>
            {!company.clearingConfirmed && <Pending>Echo to confirm this service. Hidden on the live site until then.</Pending>}
            <div><Link className="btn line" href="/clearing-forwarding">How clearing works</Link></div>
          </div>
          <PortArt />
        </section>
      )}
      <section className="split navy">
        <Photo id="team" sizes="(max-width: 860px) 100vw, 50vw" />
        <div className="pad">
          <h2>Building safely, delivering responsibly</h2>
          <p>Safety planning and quality checks are at the centre of how Echo Group works: identify the hazards, use the right protective equipment and follow the agreed construction standards.</p>
          <ul className="ticks">{["Safe working practices", "Quality workmanship", "Careful planning", "Clear project communication"].map((t) => <li key={t}><Bars light />{t}</li>)}</ul>
          <div><Link className="btn line" href="/health-safety">Our health and safety approach</Link></div>
        </div>
      </section>
      <section className="band two">
        <div className="st">
          <h2>A Liberian construction partner</h2>
          <p>Based in Monrovia, Echo Group of Companies focuses on building construction, civil works, renovation and practical engineering support. We value careful planning, safe working practices and clear communication with clients.</p>
          <Link href="/about">About our company</Link>
          <h3 style={{ marginTop: 18 }}>Project portfolio</h3>
          <p>{projects.length ? "See the projects we have published." : "Our portfolio is being prepared for publication. For relevant experience and capability information, please contact us directly."}</p>
          <Link href="/projects">Projects</Link>
        </div>
        <div><h2 style={{ marginBottom: 26 }}>Common questions</h2>{faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>
      <AskBand />
    </>
  );
}
