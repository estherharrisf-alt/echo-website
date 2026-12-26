import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AskBand, PageHead, Pending } from "@/components/ui";
import { company, showLeadership } from "@/content";

export const metadata: Metadata = { title: "Leadership", description: "The people who lead Echo Group of Companies.", alternates: { canonical: "/leadership" } };

export default function Leadership() {
  if (!showLeadership()) notFound();
  const { leaders } = company;
  return (
    <>
      <PageHead title="Leadership">The people responsible for Echo Group of Companies and the work we deliver.</PageHead>
      <section className="band">
        {leaders.length ? (
          <div className="people">
            {leaders.map((l) => (
              <article key={l.name}>
                {l.photo ? <Image src={l.photo} alt={`Portrait of ${l.name}`} width={600} height={720} sizes="(max-width: 860px) 100vw, 400px" /> : <div className="blank" aria-hidden="true">{l.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("")}</div>}
                <h2>{l.name}</h2>
                <p className="role">{l.role}</p>
                {l.bio && <p>{l.bio}</p>}
              </article>
            ))}
          </div>
        ) : (
          <>
            <Pending>Echo to supply each leader’s name, role, short introduction and photograph. The boxes below only show the layout, and this page stays hidden on the live site until names are added.</Pending>
            <div className="people" style={{ marginTop: 40 }}>
              {[1, 2, 3].map((n) => <div key={n}><div className="blank">Photograph</div><p className="role">Name</p><p>Role and a short introduction</p></div>)}
            </div>
          </>
        )}
        <p style={{ marginTop: 48 }}><Link href="/about">About our company</Link></p>
      </section>
      <AskBand />
    </>
  );
}
