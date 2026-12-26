/** Solar calculator. The formulas match Echo's earlier site. */
export type Appliance = { id: number; name: string; watts: string; quantity: string; hours: string };
export const EXAMPLE: Appliance[] = [
  { id: 1, name: "LED lights", watts: "12", quantity: "8", hours: "6" },
  { id: 2, name: "Fans", watts: "65", quantity: "3", hours: "8" },
  { id: 3, name: "Refrigerator", watts: "120", quantity: "1", hours: "12" },
  { id: 4, name: "Television", watts: "90", quantity: "1", hours: "5" },
];
export const ASSUMPTIONS = [
  { key: "sun", label: "Peak sun hours per day", value: 4.5, step: 0.1, min: 1, max: 10, hint: "Check local solar data for the site" },
  { key: "efficiency", label: "System efficiency (%)", value: 75, step: 1, min: 40, max: 100, hint: "Heat, wiring and other losses" },
  { key: "panel", label: "Panel size (W)", value: 550, step: 10, min: 50, max: 1500, hint: "Rating of one panel" },
  { key: "backup", label: "Backup time (hours)", value: 6, step: 0.5, min: 0, max: 72, hint: "With everything running" },
  { key: "depth", label: "Usable battery depth (%)", value: 80, step: 1, min: 10, max: 100, hint: "See the battery maker’s figure" },
  { key: "inverter", label: "Inverter efficiency (%)", value: 90, step: 1, min: 50, max: 100, hint: "Loss from battery to socket" },
  { key: "voltage", label: "Battery voltage (V)", value: 48, step: 12, min: 12, max: 48, hint: "12, 24 or 48 V" },
  { key: "margin", label: "Inverter margin (%)", value: 30, step: 5, min: 0, max: 200, hint: "Does not cover motor starting surge" },
] as const;
export type AssumptionKey = (typeof ASSUMPTIONS)[number]["key"];
export type Assumptions = Record<AssumptionKey, string>;
export const defaultAssumptions = () => Object.fromEntries(ASSUMPTIONS.map((a) => [a.key, String(a.value)])) as Assumptions;

const n = (v: string, min = 0, max = Infinity) => Math.min(max, Math.max(min, Number(v) || 0));

export function sizeSystem(appliances: Appliance[], a: Assumptions) {
  let dailyWh = 0;
  let loadW = 0;
  for (const x of appliances) {
    const w = n(x.watts) * n(x.quantity);
    dailyWh += w * n(x.hours, 0, 24);
    loadW += w;
  }
  const panelW = n(a.panel, 1);
  const arrayW = dailyWh / n(a.sun, 0.1) / n(String(n(a.efficiency) / 100), 0.01);
  const batteryKwh = (loadW * n(a.backup)) / (n(String(n(a.inverter) / 100), 0.01) * n(String(n(a.depth) / 100), 0.01) * 1000);
  return {
    dailyKwh: dailyWh / 1000, loadW, arrayKw: arrayW / 1000, panelW, panels: Math.ceil(arrayW / panelW),
    inverterW: Math.ceil((loadW * (1 + n(a.margin) / 100)) / 100) * 100,
    batteryKwh, batteryAh: (batteryKwh * 1000) / n(a.voltage, 1),
  };
}
export const fmt = (v: number, digits = 0) => v.toLocaleString("en-US", { maximumFractionDigits: digits });
