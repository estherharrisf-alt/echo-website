"use client";

import Link from "next/link";
import { useState } from "react";
import { DEFAULT_CHOICE, describe, estimate, EXTRAS, FINISHES, FLATS_AREA, LOCATIONS, RATES, SIZES, TYPES, usd, usdRange, withType, type BuildingType, type Choice, type Finish, type Range } from "@/lib/cost";
import { quoteLink } from "@/lib/enquiry";
import { Bill, Segments } from "./ui";

const keys = <T extends string>(o: Record<T, unknown>) => Object.keys(o) as T[];
const amount = (v: string) => Math.max(0, Number(v) || 0);

function Picks({ choice, onChange, rates }: { choice: Choice; onChange: (c: Choice) => void; rates?: Record<Finish, Range> }) {
  return (
    <div>
      <Segments name="type" legend="What are you building?" value={choice.type} onChange={(t) => onChange(withType(choice, t))}
        options={keys<BuildingType>(TYPES).map((t) => ({ value: t, label: TYPES[t][0], sub: TYPES[t][1] }))} />
      {choice.type === "flats"
        ? <fieldset><legend>Bedrooms</legend><p className="note">Four apartments with two bedrooms each, about {FLATS_AREA} m² including shared stairs and access.</p></fieldset>
        : <Segments name="beds" legend="Bedrooms" value={choice.beds} onChange={(beds) => onChange({ ...choice, beds })}
            options={Object.keys(SIZES[choice.type]).map((n) => ({ value: Number(n), label: n }))} />}
      <Segments name="finish" legend="Finishing" value={choice.finish} onChange={(finish) => onChange({ ...choice, finish })}
        options={keys<Finish>(FINISHES).map((f) => ({ value: f, label: FINISHES[f], sub: rates && `${usd(rates[f][0])}–${usd(rates[f][1])} per m²` }))} />
    </div>
  );
}

/** Short version for the homepage. */
export function CostPreview() {
  const [choice, setChoice] = useState(DEFAULT_CHOICE);
  const e = estimate(choice);
  return (
    <div className="est">
      <Picks choice={choice} onChange={setChoice} />
      <div className="res">
        <span>Early budget range</span>
        <div className="big" role="status">{usdRange(e.total)}</div>
        <p>About {e.area} m² of floor area, with a 10% contingency included.</p>
        <Link className="btn" prefetch={false} href={{ pathname: "/building-cost-calculator", query: choice }}>Add extras and see the breakdown</Link>
        <p style={{ fontSize: 15 }}>Based on sample rates per square metre. It is not a quotation and does not replace a site survey.</p>
      </div>
    </div>
  );
}

export function CostCalculator({ initial }: { initial: Choice }) {
  const [choice, setChoice] = useState(initial);
  const [own, setOwn] = useState<Partial<Record<Finish, [string, string]>>>({});
  const [place, setPlace] = useState(LOCATIONS[0]!);
  const [extras, setExtras] = useState(EXTRAS.map((name) => ({ name, on: false, value: "" })));

  const rate = (f: Finish): Range => {
    const o = own[f];
    if (!o) return RATES[f];
    const [a, b] = [amount(o[0]), amount(o[1])];
    return [Math.min(a, b), Math.max(a, b)];
  };
  const typed = own[choice.finish] ?? [String(RATES[choice.finish][0]), String(RATES[choice.finish][1])];
  const setRate = (i: 0 | 1, v: string) => setOwn({ ...own, [choice.finish]: i === 0 ? [v, typed[1]] : [typed[0], v] });
  const setExtra = (i: number, part: Partial<(typeof extras)[number]>) => setExtras(extras.map((x, j) => (j === i ? { ...x, ...part } : x)));

  const chosen = extras.filter((x) => x.on);
  const e = estimate(choice, rate(choice.finish), chosen.reduce((t, x) => t + amount(x.value), 0));
  const message = [
    `${describe(choice)}, about ${e.area} m².`,
    `Calculator range: ${usd(e.total[0])} to ${usd(e.total[1])}.`,
    ...chosen.map((x) => `Extra: ${x.name}${amount(x.value) ? ` (${usd(amount(x.value))})` : ""}`),
    "", "Preferred start: ",
  ].join("\n");

  return (
    <section className="band est" style={{ marginTop: 0 }}>
      <div>
        <Picks choice={choice} onChange={setChoice} rates={{ basic: rate("basic"), standard: rate("standard"), premium: rate("premium") }} />
        <details>
          <summary>Use your own building price</summary>
          <p>These are sample costs per square metre, not Echo prices. Replace them with your builder’s figures for the finish selected above.</p>
          <div className="fg" style={{ paddingBottom: 20 }}>
            <div><label htmlFor="low">Lower price (USD per m²)</label><input className="in" id="low" type="number" min={0} step={10} value={typed[0]} onChange={(ev) => setRate(0, ev.target.value)} /></div>
            <div><label htmlFor="high">Higher price (USD per m²)</label><input className="in" id="high" type="number" min={0} step={10} value={typed[1]} onChange={(ev) => setRate(1, ev.target.value)} /></div>
            <div><button type="button" className="btn line" onClick={() => setOwn({ ...own, [choice.finish]: undefined })}>Restore sample prices</button></div>
          </div>
        </details>
        <div style={{ margin: "30px 0" }}>
          <label htmlFor="place">Where will you build?</label>
          <select className="in" id="place" value={place} onChange={(ev) => setPlace(ev.target.value)}>{LOCATIONS.map((l) => <option key={l}>{l}</option>)}</select>
          <p className="note" style={{ marginTop: 8 }}>Location does not change the price. Local transport and labour need a site-specific quote, so add an allowance below if you expect one.</p>
        </div>
        <h2 style={{ fontSize: 24 }}>Extras</h2>
        <p className="note" style={{ margin: "6px 0 14px" }}>Tick what you need and enter your own allowance in US dollars.</p>
        {extras.map((x, i) => (
          <div className="x" key={x.name}>
            <label><input type="checkbox" checked={x.on} onChange={(ev) => setExtra(i, { on: ev.target.checked })} />{x.name}</label>
            <input className="in" type="number" min={0} step={100} placeholder="USD" aria-label={`${x.name}, allowance in USD`} disabled={!x.on} value={x.value} onChange={(ev) => setExtra(i, { value: ev.target.value })} />
          </div>
        ))}
      </div>
      <div className="res sticky">
        <span>Early budget range</span>
        <div className="big" role="status">{usdRange(e.total)}</div>
        <Bill rows={[["Floor area", `About ${e.area} m²`], ["Building works", usdRange(e.works)], ["10% contingency", usdRange(e.contingency)], ["Extras you added", usd(e.extras)], ["Location", place]]} />
        <Link className="btn" prefetch={false} href={quoteLink({ type: "building", location: place, message })}>Send this with a quote request</Link>
      </div>
      <div className="note foot-note" style={{ gridColumn: "1 / -1" }}>
        <p><strong>This is not a tender price, quotation or bill of quantities.</strong> It leaves out land, approvals, design services, unexpected foundation work and anything not listed. The standard rate follows a broad published 2026 construction guide (about USD 392–728 per m²). The basic and premium rates are assumptions. Actual costs need drawings, measurement, a site inspection and current Liberian supplier prices.</p>
      </div>
    </section>
  );
}
