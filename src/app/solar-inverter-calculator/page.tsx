import type { Metadata } from "next";
import { SolarCalculator } from "@/components/solar-calculator";
import { PageHead } from "@/components/ui";

export const metadata: Metadata = { title: "Solar and inverter calculator", description: "Estimate the solar panels, inverter and battery storage for your home or business in Liberia.", alternates: { canonical: "/solar-inverter-calculator" } };

export default function Page() {
  return (
    <>
      <PageHead title="Solar and inverter calculator">List what you want to run. We estimate the panels, inverter and battery storage.</PageHead>
      <SolarCalculator />
    </>
  );
}
