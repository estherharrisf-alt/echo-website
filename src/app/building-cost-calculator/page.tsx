import type { Metadata } from "next";
import { CostCalculator } from "@/components/cost-calculator";
import { PageHead } from "@/components/ui";
import { parseChoice } from "@/lib/cost";

export const metadata: Metadata = { title: "Building cost calculator", description: "Estimate a first budget range in US dollars for a bungalow, duplex or block of flats in Liberia.", alternates: { canonical: "/building-cost-calculator" } };

export default async function Page({ searchParams }: PageProps<"/building-cost-calculator">) {
  return (
    <>
      <PageHead title="Building cost calculator">Plan a bungalow, duplex or block of flats in Liberia. All prices are in US dollars.</PageHead>
      <CostCalculator initial={parseChoice(await searchParams)} />
    </>
  );
}
