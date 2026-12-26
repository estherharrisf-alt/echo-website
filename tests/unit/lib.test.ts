import { afterEach, describe, expect, it, vi } from "vitest";
import { estimate, parseChoice, withType, DEFAULT_CHOICE } from "@/lib/cost";
import { deliver, deliveryProblems } from "@/lib/deliver";
import { buildEmail, quoteLink, validate, whatsappLink } from "@/lib/enquiry";
import { getSiteUrl, isIndexable } from "@/lib/site-mode";
import { defaultAssumptions, EXAMPLE, sizeSystem } from "@/lib/solar";
import { isRateLimited, isTooFast } from "@/lib/spam";

const good = { name: "Test Person", company: "", email: "test@example.com", phone: "+231 555", type: "civil", location: "", message: "A drain" };
const mail = { FORM_DELIVERY: "resend", RESEND_API_KEY: "k", ENQUIRY_TO: "to@example.com", ENQUIRY_FROM: "from@example.com" };
afterEach(() => vi.unstubAllGlobals());

describe("building cost", () => {
  it("matches the earlier site", () => {
    const round = (c: Parameters<typeof estimate>[0], extras = 0) => estimate(c, undefined, extras).total.map(Math.round);
    expect(round(DEFAULT_CHOICE)).toEqual([56056, 104104]);
    expect(round({ type: "duplex", beds: 6, finish: "premium" })).toEqual([297110, 447700]);
    expect(round({ type: "flats", beds: 2, finish: "basic" }, 2500)).toEqual([192250, 249175]);
  });
  it("keeps bedrooms valid when the type changes", () => {
    expect(withType({ ...DEFAULT_CHOICE, beds: 1 }, "duplex").beds).toBe(3);
    expect(withType({ ...DEFAULT_CHOICE, beds: 5 }, "duplex").beds).toBe(5);
  });
  it("ignores bad values in the address", () => {
    expect(parseChoice({ type: "toString", beds: "99", finish: "constructor" })).toEqual(DEFAULT_CHOICE);
    expect(parseChoice({ type: "duplex", beds: "1", finish: ["basic"] })).toEqual({ type: "duplex", beds: 3, finish: "standard" });
    expect(parseChoice({ type: "duplex", beds: "4", finish: "basic" })).toEqual({ type: "duplex", beds: 4, finish: "basic" });
  });
});

it("sizes the example solar system like the earlier site", () => {
  const r = sizeSystem(EXAMPLE, defaultAssumptions());
  expect(r).toMatchObject({ loadW: 501, panels: 3, inverterW: 700 });
  expect(r.dailyKwh).toBeCloseTo(4.026);
  expect(r.batteryKwh).toBeCloseTo(4.175);
  expect(sizeSystem([], defaultAssumptions())).toMatchObject({ panels: 0, inverterW: 0, batteryKwh: 0 });
});

describe("enquiries", () => {
  it("accepts a good enquiry and rejects bad answers", () => {
    expect(validate(good)).toEqual({});
    expect(Object.keys(validate({ ...good, name: "", email: "a@b", type: "toString" }))).toEqual(["name", "email", "type"]);
    expect(validate({ ...good, email: "a@b.com,c@d.com" })).toHaveProperty("email");
    expect(validate({ ...good, company: "x".repeat(161) })).toHaveProperty("company");
  });
  it("keeps line breaks out of the email subject", () => {
    expect(buildEmail({ ...good, name: "A\r\nBcc: x@example.com" }).subject).toBe("Website enquiry: Civil works, A Bcc: x@example.com");
  });
  it("builds links safely", () => expect(quoteLink({ type: "civil", message: "a&b=c" })).toBe("/contact?type=civil&message=a%26b%3Dc"));
  it("opens WhatsApp with the enquiry typed", () => {
    const url = new URL(whatsappLink("+231 (0) 555-01", good));
    expect(url.pathname).toBe("/231055501");
    expect(url.searchParams.get("text")).toContain("What you need, and when:\nA drain");
  });
  it("does not claim to send when sending is off or incomplete", async () => {
    expect(await deliver(good, {})).toBe(false);
    await expect(deliver(good, { FORM_DELIVERY: "resend" })).rejects.toThrow("RESEND_API_KEY");
    expect(deliveryProblems(mail)).toEqual([]);
  });
  it("sends through the email service and reports failure", async () => {
    const send = vi.fn<(url: string, init: RequestInit) => Promise<Response>>(async () => new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", send);
    expect(await deliver(good, mail)).toBe(true);
    expect(JSON.parse(String(send.mock.calls[0]![1].body))).toMatchObject({ to: ["to@example.com"], reply_to: "test@example.com" });
    vi.stubGlobal("fetch", async () => new Response("", { status: 500 }));
    await expect(deliver(good, mail)).rejects.toThrow("500");
  });
  it("limits spam", () => {
    expect([isTooFast("100"), isTooFast("x"), isTooFast("9000"), isTooFast(null)]).toEqual([true, true, false, false]);
    const tries = Array.from({ length: 6 }, () => isRateLimited("a", 1000));
    expect(tries).toEqual([false, false, false, false, false, true]);
    expect(isRateLimited("a", 1000 + 11 * 60 * 1000)).toBe(false);
  });
});

it("stays hidden from search engines unless live", () => {
  expect([isIndexable({}), isIndexable({ SITE_MODE: "preview" }), isIndexable({ SITE_MODE: "live" })]).toEqual([false, false, true]);
  expect(getSiteUrl({ VERCEL_URL: "x.vercel.app" }).host).toBe("x.vercel.app");
});
