/** Building cost calculator. Sizes, rates and the 10% contingency match Echo's earlier site. */
export const TYPES = { bungalow: ["Bungalow", "One storey"], duplex: ["Duplex", "Two storeys"], flats: ["Block of flats", "Four 2-bedroom units"] } as const;
export const FINISHES = { basic: "Basic", standard: "Standard", premium: "Premium" } as const;
export type BuildingType = keyof typeof TYPES;
export type Finish = keyof typeof FINISHES;
export type Range = [low: number, high: number];

/** Approximate floor area in m² by number of bedrooms. */
export const SIZES: Record<Exclude<BuildingType, "flats">, Record<number, number>> = {
  bungalow: { 1: 65, 2: 95, 3: 130, 4: 165, 5: 200, 6: 235 },
  duplex: { 3: 190, 4: 250, 5: 310, 6: 370 },
};
export const FLATS_AREA = 575;
/** Sample prices in USD per m². Not Echo quotations. */
export const RATES: Record<Finish, Range> = { basic: [300, 390], standard: [392, 728], premium: [730, 1100] };
export const CONTINGENCY = 0.1;
export const EXTRAS = ["Borehole and water supply", "Fence and gate", "Septic and sanitation", "Paving and access", "Solar and inverter", "Transport / remote site"];
export const LOCATIONS = ["Monrovia (Montserrado)", "Paynesville (Montserrado)", "Brewerville (Montserrado)", "Kakata (Margibi)", "Buchanan (Grand Bassa)", "Gbarnga (Bong)", "Ganta (Nimba)", "Voinjama (Lofa)", "Zwedru (Grand Gedeh)", "Harper (Maryland)", "Greenville (Sinoe)", "Robertsport (Grand Cape Mount)", "Other location in Liberia"];

export type Choice = { type: BuildingType; beds: number; finish: Finish };
export const DEFAULT_CHOICE: Choice = { type: "bungalow", beds: 3, finish: "standard" };

/** Keeps the bedroom count valid for the building type. */
export function withType(c: Choice, type: BuildingType): Choice {
  return { ...c, type, beds: type !== "flats" && !SIZES[type][c.beds] ? 3 : c.beds };
}

/** Reads a choice from the page address, ignoring anything invalid. */
export function parseChoice(q: Record<string, string | string[] | undefined>): Choice {
  const has = (o: object, k: unknown): k is string => typeof k === "string" && Object.hasOwn(o, k);
  const beds = Number(q.beds);
  const c: Choice = {
    type: DEFAULT_CHOICE.type,
    beds: Number.isInteger(beds) && beds >= 1 && beds <= 6 ? beds : DEFAULT_CHOICE.beds,
    finish: has(RATES, q.finish) ? (q.finish as Finish) : DEFAULT_CHOICE.finish,
  };
  return withType(c, has(TYPES, q.type) ? (q.type as BuildingType) : c.type);
}

export function estimate(c: Choice, rate: Range = RATES[c.finish], extras = 0) {
  const area = c.type === "flats" ? FLATS_AREA : SIZES[c.type][c.beds]!;
  const times = (n: number): Range => [area * rate[0] * n, area * rate[1] * n];
  const works = times(1);
  return { area, extras, works, contingency: times(CONTINGENCY), total: works.map((w) => w * (1 + CONTINGENCY) + extras) as Range };
}

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
export const usd = (n: number) => money.format(n);
export const usdRange = ([a, b]: Range) => `${usd(a)} – ${usd(b)}`;

export function describe(c: Choice): string {
  const beds = c.type === "flats" ? "four 2-bedroom apartments" : `${c.beds} bedroom${c.beds > 1 ? "s" : ""}`;
  return `${TYPES[c.type][0]}, ${beds}, ${FINISHES[c.finish].toLowerCase()} finishing`;
}
