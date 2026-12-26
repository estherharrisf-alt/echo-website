import { buildEmail, type Values } from "./enquiry.ts";

type Env = Record<string, string | undefined>;

/** Lists what is missing before enquiries can be emailed. */
export function deliveryProblems(env: Env = process.env): string[] {
  if (env.FORM_DELIVERY?.trim() !== "resend") return ["FORM_DELIVERY is not set to resend"];
  return ["RESEND_API_KEY", "ENQUIRY_TO", "ENQUIRY_FROM"].filter((k) => !env[k]?.trim()).map((k) => `${k} is empty`);
}

/** Emails an enquiry. Returns false when sending is switched off; throws when sending fails. Never log the contents. */
export async function deliver(v: Values, env: Env = process.env): Promise<boolean> {
  const mode = env.FORM_DELIVERY?.trim() || "none";
  if (mode === "none") return false;
  const problems = deliveryProblems(env);
  if (problems.length) throw new Error(problems.join(", "));
  const mail = buildEmail(v);
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY!.trim()}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: env.ENQUIRY_FROM!.trim(), to: [env.ENQUIRY_TO!.trim()], reply_to: mail.replyTo, subject: mail.subject, text: mail.text }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Resend answered ${res.status}`);
  return true;
}
