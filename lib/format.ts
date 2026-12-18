/** lib/format.ts
 * Formatage des données pour l'affichage
*/
export const CURRENCY = "XOF";
export const CURRENCY_SYMBOL = "F CFA";

const LOCALE = "fr-FR";

const numberFmt = new Intl.NumberFormat(LOCALE, { maximumFractionDigits: 0 });
const currencyFmt = new Intl.NumberFormat(LOCALE, {
  style: "currency",
  currency: CURRENCY,
  maximumFractionDigits: 0,
});
const compactFmt = new Intl.NumberFormat(LOCALE, { maximumFractionDigits: 1 });
const percentFmt = new Intl.NumberFormat(LOCALE, {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** "1 450 000 F CFA" (tableaux, textes) */
export const formatCurrency = (v: number) => currencyFmt.format(v);

/** "1 450 000" (quand le symbole est affiché à part) */
export const formatAmount = (v: number) => numberFmt.format(v);

export const formatPercent = (v: number) => `${percentFmt.format(v)}%`;

/** Axes des graphiques : 0, 500 k, 1,5 M, 20 M… */
export const formatAxisK = (v: number) => {
  if (v === 0) return "0";
  if (Math.abs(v) >= 1_000_000) return `${compactFmt.format(v / 1_000_000)} M`;
  return `${compactFmt.format(v / 1_000)} k`;
};