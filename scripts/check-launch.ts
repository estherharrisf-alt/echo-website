import { company } from "../src/company.ts";
import { deliveryProblems } from "../src/lib/deliver.ts";

/** Lists what still blocks a public launch. Run it with the live settings loaded. */
const blocks = [
  !company.phone && !company.whatsapp && "Echo's phone or WhatsApp number is missing (src/company.ts)",
  !company.email && "Echo's email address is missing (src/company.ts)",
  !company.ratesApproved && "Echo has not approved the building prices (src/lib/cost.ts, then ratesApproved)",
  !company.logoApproved && "The logo is a redrawn copy, not Echo's official file (src/components/logo.tsx, then logoApproved)",
  !process.env.NEXT_PUBLIC_SITE_URL && "NEXT_PUBLIC_SITE_URL is empty",
  ...deliveryProblems().map((p) => `Enquiries are not emailed yet: ${p}`),
].filter(Boolean);
/** Not blockers: these stay hidden on the live site until Echo supplies them. */
const hidden = [
  !company.clearingConfirmed && "Clearing and forwarding: Echo has not confirmed the service or the wording (clearingConfirmed)",
  !company.leaders.length && "Leadership page: no names yet (leaders)",
  !company.profile && "Company profile download: no PDF yet (profile)",
  !company.liberianOwned && "\"Liberian-owned\" on the About page: not confirmed (liberianOwned)",
].filter(Boolean);
if (hidden.length) console.log(`Hidden on the live site for now (src/company.ts):\n${hidden.map((h) => `- ${h}`).join("\n")}\n`);
if (blocks.length) {
  console.log(`Not ready to launch. ${blocks.length} to fix:\n${blocks.map((b) => `- ${b}`).join("\n")}`);
  process.exit(1);
}
console.log("Ready: every launch check passed.");
