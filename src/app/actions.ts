"use server";

import { headers } from "next/headers";
import { deliver } from "@/lib/deliver";
import { readValues, validate, type Errors, type Values } from "@/lib/enquiry";
import { ELAPSED, HONEYPOT, isRateLimited, isTooFast } from "@/lib/spam";

export type FormState =
  | { status: "idle" }
  | { status: "invalid"; errors: Errors; values: Values }
  | { status: "accepted"; delivered: boolean; values: Values }
  | { status: "error"; message: string; values: Values };

/** Checks the enquiry again on the server, then emails it. */
export async function sendEnquiry(_prev: FormState, form: FormData): Promise<FormState> {
  const values = readValues((name) => form.get(name));
  // A filled hidden field means a bot: say thank you and discard it.
  if (form.get(HONEYPOT)) return { status: "accepted", delivered: true, values: {} };
  if (isTooFast(form.get(ELAPSED))) return { status: "error", message: "That was very quick. Please wait a few seconds and send it again.", values };
  const errors = validate(values);
  if (Object.keys(errors).length) return { status: "invalid", errors, values };
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) return { status: "error", message: "You have sent several enquiries. Please try again in 10 minutes.", values };
  try {
    return { status: "accepted", delivered: await deliver(values), values };
  } catch (e) {
    console.error("Enquiry not sent:", e instanceof Error ? e.message : "unknown error");
    return { status: "error", message: "We could not send your enquiry. Your answers are still here, so please try again.", values };
  }
}
