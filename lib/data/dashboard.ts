/** lib/data/dashboard.ts
 * Données factices du tableau de bord. Montants en F CFA (XOF, entiers)
 * Plus tard: requêtes Drizzle, avec `await requireSession()` en première ligne
*/
export type StatKey = "received" | "upcoming" | "overdue" | "expenses";
export type Stat = { key: StatKey; label: string; value: number; change: number };
export type RentalPoint = { label: string; income: number; expenses: number; maintenance: number };
export type RevenuePoint = { month: string; income: number; expenses: number };
export type UnitSlice = { status: "booked" | "occupied" | "vacant"; units: number };
export type ValuationPoint = { year: string; value: number };

/** Convertit des millions de F CFA en F CFA */
const M = (millions: number) => Math.round(millions * 1_000_000);

export async function getDashboardStats(): Promise<Stat[]> {
  return [
    { key: "received", label: "Loyers perçus", value: 1_450_000, change: 16.29 },
    { key: "upcoming", label: "Paiements à venir", value: 2_450_000, change: -16.29 },
    { key: "overdue", label: "Loyers en retard", value: 1_234_560, change: 16.29 },
    { key: "expenses", label: "Dépenses totales", value: 1_234_560, change: -16.29 },
  ];
}

export async function getRentalPayments(): Promise<RentalPoint[]> {
  const labels = ["7 janv.", "8 janv.", "9 janv.", "10 janv.", "11 janv.", "12 janv.", "13 janv.", "14 janv.", "15 janv."];
  const income = [19.5, 20.5, 20.75, 21.5, 22, 21.25, 23, 24, 27.5];
  const maintenance = [12, 12.5, 12.75, 13, 13.5, 13.25, 14, 15, 17.5];
  const expenses = [4.5, 6, 7, 8.5, 10.5, 9, 12, 13.5, 15.5];
  return labels.map((label, i) => ({
    label,
    income: M(income[i]),
    expenses: M(expenses[i]),
    maintenance: M(maintenance[i]),
  }));
}

export async function getTotalRevenue(): Promise<RevenuePoint[]> {
  const rows: [string, number, number][] = [
    ["Janv.", 36, 26],
    ["Févr.", 11, 18],
    ["Mars", 30, 23],
    ["Avr.", 34, 21],
    ["Mai", 15.5, 9],
    ["Juin", 40, 31],
    ["Juil.", 22, 10],
    ["Août", 33, 19],
    ["Sept.", 29, 16],
    ["Oct.", 33, 25],
  ];
  return rows.map(([month, income, expenses]) => ({
    month,
    income: M(income),
    expenses: M(expenses),
  }));
}

export async function getPropertyUnits(): Promise<UnitSlice[]> {
  return [
    { status: "booked", units: 52 },
    { status: "occupied", units: 97 },
    { status: "vacant", units: 23 },
  ];
}

export async function getPropertyValuation(): Promise<ValuationPoint[]> {
  const values = [3, 9, 16, 22, 26, 30, 42, 55, 65, 75];
  return values.map((v, i) => ({ year: String(2017 + i), value: M(v) }));
}