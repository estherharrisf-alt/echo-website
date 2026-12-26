"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ASSUMPTIONS, defaultAssumptions, EXAMPLE, fmt, sizeSystem, type Appliance } from "@/lib/solar";
import { quoteLink } from "@/lib/enquiry";
import { Bill } from "./ui";

const COLUMNS = [["name", "Appliance"], ["watts", "Watts"], ["quantity", "Quantity"], ["hours", "Hours a day"]] as const;

export function SolarCalculator() {
  const [items, setItems] = useState(EXAMPLE);
  const [a, setA] = useState(defaultAssumptions);
  const nextId = useRef(100);
  const addButton = useRef<HTMLButtonElement>(null);
  const r = sizeSystem(items, a);
  const edit = (id: number, part: Partial<Appliance>) => setItems(items.map((x) => (x.id === id ? { ...x, ...part } : x)));
  const results: [string, string][] = [["Energy used per day", `${fmt(r.dailyKwh, 2)} kWh`], ["Solar panels", `${fmt(r.panels)} × ${fmt(r.panelW)} W`], ["Inverter, at least", `${fmt(r.inverterW)} W`], ["Battery storage", `${fmt(r.batteryKwh, 2)} kWh`]];
  const message = ["Solar and inverter assessment.", ...results.map(([k, v]) => `${k}: ${v}`), "", ""].join("\n");

  return (
    <section className="band est" style={{ marginTop: 0 }}>
      <div>
        <h2 style={{ fontSize: 30, marginBottom: 8 }}>Your appliances</h2>
        <p className="note" style={{ marginBottom: 22 }}>These four are an example. Change them to match your home or business.</p>
        {items.map((x) => (
          <div className="ap" key={x.id}>
            {COLUMNS.map(([k, label]) => (
              <div key={k}>
                <label htmlFor={`${k}-${x.id}`}>{label}</label>
                <input className="in" id={`${k}-${x.id}`} value={x[k]} type={k === "name" ? "text" : "number"} min={k === "name" ? undefined : 0} max={k === "hours" ? 24 : undefined} step={k === "hours" ? 0.5 : undefined} onChange={(e) => edit(x.id, { [k]: e.target.value })} />
              </div>
            ))}
            <button type="button" aria-label={`Remove ${x.name || "appliance"}`} onClick={() => { setItems(items.filter((y) => y.id !== x.id)); addButton.current?.focus(); }}>
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 3L15 15M15 3L3 15" stroke="currentColor" strokeWidth="3" /></svg>
            </button>
          </div>
        ))}
        {items.length === 0 && <p className="note">Add an appliance to start.</p>}
        <div className="row" style={{ margin: "20px 0 34px" }}>
          <button ref={addButton} type="button" className="btn line" onClick={() => setItems([...items, { id: nextId.current++, name: "New appliance", watts: "100", quantity: "1", hours: "4" }])}>Add appliance</button>
          <button type="button" className="btn line" onClick={() => { setItems(EXAMPLE); setA(defaultAssumptions()); }}>Reset example</button>
        </div>
        <details>
          <summary>System assumptions</summary>
          <div className="assume">
            {ASSUMPTIONS.map((f) => (
              <div key={f.key}>
                <label htmlFor={f.key}>{f.label}</label>
                {f.key === "voltage"
                  ? <select className="in" id={f.key} value={a.voltage} onChange={(e) => setA({ ...a, voltage: e.target.value })}>{["12", "24", "48"].map((v) => <option key={v}>{v}</option>)}</select>
                  : <input className="in" id={f.key} type="number" min={f.min} max={f.max} step={f.step} value={a[f.key]} onChange={(e) => setA({ ...a, [f.key]: e.target.value })} />}
                <p className="note">{f.hint}</p>
              </div>
            ))}
          </div>
        </details>
      </div>
      <div className="res sticky">
        <span>Estimated system</span>
        <div className="big4" role="status">{results.map(([k, v]) => <div key={k}><span>{k}</span><strong>{v}</strong></div>)}</div>
        <Bill rows={[["Everything running at once", `${fmt(r.loadW)} W`], ["Solar array needed", `${fmt(r.arrayKw, 2)} kWp`], [`Battery at ${a.voltage} V`, `${fmt(r.batteryAh, 1)} Ah`]]} />
        <Link className="btn" prefetch={false} href={quoteLink({ type: "other", message })}>Request a professional assessment</Link>
      </div>
      <div className="note foot-note" style={{ gridColumn: "1 / -1" }}>
        <p><strong>This is an early planning estimate, not an electrical design or an installation quote.</strong> It assumes every appliance runs for the whole backup period, which can overstate or understate real use. A qualified installer must check motor starting surges, equipment limits, battery type, shading, roof loading, and fire and electrical codes.</p>
      </div>
    </section>
  );
}
