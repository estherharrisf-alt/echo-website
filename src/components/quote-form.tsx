"use client";

import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { sendEnquiry, type FormState } from "@/app/actions";
import { FIELDS, readValues, whatsappLink, validate, type Errors, type Values } from "@/lib/enquiry";
import { ELAPSED, HONEYPOT } from "@/lib/spam";

export function QuoteForm({ prefill, types, whatsapp }: { prefill: Values; types: [string, string][]; whatsapp: string | null }) {
  const [state, send, pending] = useActionState<FormState, FormData>(sendEnquiry, { status: "idle" });
  const [checked, setChecked] = useState<Errors | null>(null);
  const opened = useRef(0);
  const done = useRef<HTMLDivElement>(null);
  useEffect(() => { opened.current = performance.now(); }, []);
  useEffect(() => { if (state.status === "accepted") done.current?.focus(); }, [state]);

  if (state.status === "accepted") {
    const chat = whatsapp && state.values.message ? whatsappLink(whatsapp, state.values) : null;
    return (
      <div className="done" ref={done} tabIndex={-1}>
        <h2 style={{ fontSize: 30 }}>{state.delivered ? "Thank you. Your enquiry is on its way." : chat ? "One more step: send it on WhatsApp" : "Your enquiry was not sent"}</h2>
        <p>{state.delivered ? "The Echo team will reply using the contact details you gave." : chat ? "Your enquiry has not been sent yet. The button opens WhatsApp with it already typed." : "This form is not connected to an Echo inbox yet. Please contact Echo through Facebook for now."}</p>
        {chat && <div><a className="btn" href={chat} target="_blank" rel="noopener">{state.delivered ? "Send a copy on WhatsApp" : "Open WhatsApp"}</a></div>}
      </div>
    );
  }

  const errors = checked ?? (state.status === "invalid" ? state.errors : {});
  const values = "values" in state ? state.values : prefill;

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); // keeps the answers in place; without JavaScript the form still posts normally
    const data = new FormData(e.currentTarget);
    const found = validate(readValues((n) => data.get(n)));
    setChecked(found);
    const first = FIELDS.find((f) => found[f.name]);
    if (first) return document.getElementById(first.name)?.focus();
    data.set(ELAPSED, String(performance.now() - opened.current));
    startTransition(() => send(data));
  }

  return (
    <form action={send} onSubmit={submit} noValidate>
      <div className="fg">
        {FIELDS.map((f) => {
          const error = errors[f.name];
          const common = { id: f.name, name: f.name, className: "in", required: Boolean(f.error), maxLength: f.max, defaultValue: values[f.name] ?? "", autoComplete: f.autoComplete, placeholder: f.placeholder, "aria-invalid": error ? true : undefined, "aria-describedby": error ? `${f.name}-error` : undefined };
          const { maxLength, placeholder, ...select } = common;
          return (
            <div key={f.name} className={f.kind === "area" ? "w" : undefined}>
              <label htmlFor={f.name}>{f.label}{f.error ? "" : " (optional)"}</label>
              {f.kind === "area" ? <textarea {...common} />
                : f.kind === "select" ? <select {...select}><option value="">Choose one</option>{types.map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
                : <input {...select} type={f.kind} maxLength={maxLength} placeholder={placeholder} />}
              {error && <p className="err" id={`${f.name}-error`}>{error}</p>}
            </div>
          );
        })}
        <div className="hp" aria-hidden="true"><label htmlFor={HONEYPOT}>Leave this empty</label><input id={HONEYPOT} name={HONEYPOT} tabIndex={-1} autoComplete="off" /></div>
        <div className="w">
          <button className="btn" disabled={pending}>{pending ? "Sending…" : "Send project details"}</button>
          {state.status === "error" && !pending && <p className="failed" role="alert">{state.message}</p>}
        </div>
      </div>
    </form>
  );
}
