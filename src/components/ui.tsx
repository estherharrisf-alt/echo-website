import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { photos, type PhotoId } from "@/content";
import { quoteLink } from "@/lib/enquiry";
import { isIndexable } from "@/lib/site-mode";

export function Photo({ id, sizes, eager = false }: { id: PhotoId; sizes: string; eager?: boolean }) {
  const { src, alt } = photos[id];
  return <Image src={src} alt={alt} sizes={sizes} loading={eager ? "eager" : "lazy"} />;
}

/** The two red bars from the logo, used as a marker. */
export function Bars({ light = false }: { light?: boolean }) {
  return (
    <svg viewBox="0 0 28 18" aria-hidden="true">
      <path d="M3 4H25M3 14H19" stroke={light ? "#ff4d61" : "#d6152d"} strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function PageHead({ title, children, photo, art }: { title: string; children: ReactNode; photo?: PhotoId; art?: ReactNode }) {
  return (
    <section className={photo || art ? "ph" : "ph solo"}>
      <div>
        <h1>{title}</h1>
        <p className="lead">{children}</p>
      </div>
      {photo && <Photo id={photo} sizes="(max-width: 860px) 100vw, 47vw" eager />}
      {art}
    </section>
  );
}

/** Marks something Echo still has to supply or confirm. Shown in preview only. */
export function Pending({ children }: { children: ReactNode }) {
  return isIndexable() ? null : <p className="todo">Draft note: {children}</p>;
}

const choices = [["building", "A new building"], ["renovation", "A renovation"], ["civil", "Civil works"], ["planning", "Plans or an estimate"], ["supervision", "Site supervision"]] as const;

export function AskBand() {
  return (
    <section className="band navy ask">
      <div className="st">
        <h2>What do you want to build?</h2>
        <p className="lead">Pick the closest match. It opens the quote form with your project type filled in.</p>
        <div className="row">
          {choices.map(([type, label]) => <Link key={type} href={quoteLink({ type })} prefetch={false}>{label}</Link>)}
        </div>
      </div>
    </section>
  );
}

export function Segments<T extends string | number>({ name, legend, options, value, onChange }: {
  name: string; legend: string; options: { value: T; label: string; sub?: string }[]; value: T; onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="seg">
        {options.map((o) => (
          <label key={o.value}>
            <input type="radio" name={name} value={o.value} checked={o.value === value} onChange={() => onChange(o.value)} />
            <span>{o.label}{o.sub && <small>{o.sub}</small>}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Bill({ rows }: { rows: [string, string][] }) {
  return <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
}
