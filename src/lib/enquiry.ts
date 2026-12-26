/** The quote form. One list of fields drives the page, the browser check, the server check and the email. */
export const PROJECT_TYPES: Record<string, string> = {
  building: "Building construction", civil: "Civil works", renovation: "Renovation and remodeling",
  planning: "Planning or estimating", supervision: "Construction supervision", other: "Other",
};
export type Field = { name: string; label: string; kind: "text" | "email" | "tel" | "select" | "area"; max: number; error?: string; autoComplete?: string; placeholder?: string };
export const FIELDS: Field[] = [
  { name: "name", label: "Your name", kind: "text", max: 120, error: "Enter your name.", autoComplete: "name" },
  { name: "company", label: "Company or organization", kind: "text", max: 160, autoComplete: "organization" },
  { name: "email", label: "Email", kind: "email", max: 200, error: "Enter an email address, such as name@example.com.", autoComplete: "email" },
  { name: "phone", label: "Phone or WhatsApp", kind: "tel", max: 60, error: "Enter a phone or WhatsApp number.", autoComplete: "tel", placeholder: "+231" },
  { name: "type", label: "Project type", kind: "select", max: 40, error: "Choose a project type." },
  { name: "location", label: "Project location", kind: "text", max: 200, placeholder: "City, county" },
  { name: "message", label: "What you want to build, and when", kind: "area", max: 4000, error: "Tell us what you want to build." },
];
export type Values = Record<string, string>;
export type Errors = Record<string, string>;

export function readValues(get: (name: string) => unknown): Values {
  return Object.fromEntries(FIELDS.map((f) => { const v = get(f.name); return [f.name, typeof v === "string" ? v.trim() : ""]; }));
}

export function validate(v: Values): Errors {
  const errors: Errors = {};
  for (const f of FIELDS) {
    const value = v[f.name] ?? "";
    if (value.length > f.max) errors[f.name] = `Keep this under ${f.max} characters.`;
    else if (!f.error) continue;
    else if (!value || (f.kind === "email" && !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(value)) || (f.kind === "select" && !Object.hasOwn(PROJECT_TYPES, value))) errors[f.name] = f.error;
  }
  return errors;
}

/** Link to the quote form with answers filled in. */
export function quoteLink(v: { type?: string; location?: string; message?: string }): string {
  const q = new URLSearchParams(Object.entries(v).filter((e): e is [string, string] => Boolean(e[1])));
  return `/contact${q.size ? `?${q}` : ""}`;
}

const oneLine = (s: string) => s.replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, 150);

export function buildEmail(v: Values) {
  return {
    subject: oneLine(`Website enquiry: ${PROJECT_TYPES[v.type ?? ""] ?? "Other"}, ${v.name}`),
    replyTo: oneLine(v.email ?? ""),
    text: FIELDS.map((f) => `${f.label}:\n${(f.kind === "select" ? PROJECT_TYPES[v[f.name] ?? ""] : v[f.name]) || "(not given)"}`).join("\n\n"),
  };
}
