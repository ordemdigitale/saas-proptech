/* components/dashboard/sections.tsx */
import {
  getPropertyUnits,
  getPropertyValuation,
  getRentalPayments,
  getTotalRevenue,
} from "@/lib/data/dashboard";
import { PropertyUnitsChart } from "./property-units-chart";
import { PropertyValuationChart } from "./property-valuation-chart";
import { RentalPaymentsChart } from "./rental-payments-chart";
import { TotalRevenueChart } from "./total-revenue-chart";

export async function RentalPaymentsSection() {
  return <RentalPaymentsChart data={await getRentalPayments()} />;
}
export async function TotalRevenueSection() {
  return <TotalRevenueChart data={await getTotalRevenue()} />;
}
export async function PropertyUnitsSection() {
  return <PropertyUnitsChart data={await getPropertyUnits()} />;
}
export async function PropertyValuationSection() {
  return <PropertyValuationChart data={await getPropertyValuation()} />;
}