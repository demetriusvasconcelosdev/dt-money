export type Row = {
  name: string;
  category: string;
  cents: number;
  date: string;
};
export const balance = (rows: Row[]) =>
  rows.reduce((sum, entry) => sum + entry.cents, 0);
export function amount(value: string, sign: string) {
  const cents = Math.round(Number(value) * 100);
  if (!Number.isSafeInteger(cents) || cents < 1 || !["1", "-1"].includes(sign))
    throw Error("Invalid amount");
  return Number(sign) * cents;
}
export function search(rows: Row[], term: string) {
  return rows.filter((r) =>
    (r.name + " " + r.category).toLowerCase().includes(term.toLowerCase()),
  );
}
