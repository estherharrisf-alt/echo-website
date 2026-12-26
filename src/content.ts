/**
 * Everything Echo may want to change is in this file.
 * Never invent facts about Echo. Leave a value as null until Echo supplies it:
 * the preview marks the gap, the live site hides it, and `npm run check:launch` lists it.
 */
import planning from "./assets/photos/planning.webp";
import site from "./assets/photos/site.webp";
import building from "./assets/photos/building.webp";
import civil from "./assets/photos/civil.webp";
import renovation from "./assets/photos/renovation.webp";
import supervision from "./assets/photos/supervision.webp";
import team from "./assets/photos/team.webp";
import hardHat from "./assets/photos/hard-hat.webp";
import { company } from "./company";
import { isIndexable } from "./lib/site-mode";

export { company };

/** Stock photographs from Echo's earlier site. They do not show Echo projects. */
export const photos = {
  planning: { src: planning, alt: "A designer checking drawings at a desk" },
  site: { src: site, alt: "Excavator beside new concrete foundations" },
  building: { src: building, alt: "Workers placing steel reinforcement for a foundation" },
  civil: { src: civil, alt: "Workers in safety vests clearing a paved surface" },
  renovation: { src: renovation, alt: "Two people plastering a room during renovation" },
  supervision: { src: supervision, alt: "A supervisor and a site worker reviewing plans" },
  team: { src: team, alt: "Two construction workers in hard hats and safety vests" },
  hardHat: { src: hardHat, alt: "Yellow hard hat and red work gloves on a building site" },
} as const;
export type PhotoId = keyof typeof photos;

/**
 * Pages waiting for Echo are shown (and marked) in preview, and hidden on the live site.
 */
export const showClearing = () => company.clearingConfirmed || !isIndexable();
export const showLeadership = () => company.leaders.length > 0 || !isIndexable();

export type NavItem = { href: string; label: string; /** Left out of the wide-screen menu; still in the phone menu and footer. */ minor?: boolean };
export const getNav = (): NavItem[] => [
  { href: "/services", label: "Construction" },
  ...(showClearing() ? [{ href: "/clearing-forwarding", label: "Clearing & forwarding" }] : []),
  { href: "/projects", label: "Projects" },
  { href: "/building-cost-calculator", label: "Cost calculator" },
  { href: "/solar-inverter-calculator", label: "Solar calculator" },
  { href: "/about", label: "About" },
  ...(showLeadership() ? [{ href: "/leadership", label: "Leadership", minor: true }] : []),
  { href: "/health-safety", label: "Health & safety", minor: true },
];

export const services: { photo: PhotoId; title: string; short: string; fullTitle: string; full: string; type: string }[] = [
  { photo: "planning", type: "planning", title: "Project planning and estimating", short: "Work schedules, quantity take-offs, early cost estimates and construction method planning.", fullTitle: "Planning, scheduling and costing", full: "Construction schedules, technical methodology, quantity take-offs and cost planning documents for project delivery." },
  { photo: "site", type: "civil", title: "Site preparation and earthworks", short: "Clearing, earthmoving, excavation and preparation, so construction can start safely.", fullTitle: "Site preparation and earthworks", full: "Site preparation, earthmoving, excavation, grading and groundwork coordination before major construction starts." },
  { photo: "building", type: "building", title: "Building construction", short: "Homes, commercial buildings and institutions, from foundations and structure through to finishing.", fullTitle: "Building construction", full: "Construction of buildings and structural elements, including foundations, masonry, concrete and finishing, according to project requirements." },
  { photo: "civil", type: "civil", title: "Civil and infrastructure works", short: "Civil works, drainage and community infrastructure, built to the project specification.", fullTitle: "Civil engineering works", full: "Civil works and infrastructure construction, including drainage, surface improvements and community facilities, as the project specification requires." },
  { photo: "renovation", type: "renovation", title: "Renovation and remodeling", short: "Improvements, refurbishment, repairs, interior updates and structural renovation planning.", fullTitle: "Renovation and remodeling", full: "Repairs, adaptations, maintenance and renovation of existing buildings, with a focus on function and durability." },
  { photo: "supervision", type: "supervision", title: "Construction management", short: "Site supervision, work coordination, progress monitoring and project records.", fullTitle: "Construction supervision", full: "On-site coordination, workmanship checks, progress records and communication with everyone involved in the project." },
];

/**
 * Finished projects, each approved by Echo before it is added.
 * Example: { name: "...", location: "...", work: "...", delivered: "...", completed: "...", photo: importedImage, alt: "..." }
 */
export const projects: { name: string; location: string; work: string; delivered: string; completed: string; photo: typeof planning; alt: string }[] = [];

export const faq = [
  ["What construction services can I ask about?", "Building construction, civil works, renovation, site preparation and construction management."],
  ["How do I request a quotation?", "Use the quote form. Share your project location, what you want built, drawings if you have them, and your preferred schedule."],
  ["Does Echo work outside Monrovia?", "Send us the project location and we will review our capacity and the project requirements."],
  ["Can I submit an RFP or tender?", "Yes. Send your procurement or project enquiry and the team will review the documents available."],
] as const;
