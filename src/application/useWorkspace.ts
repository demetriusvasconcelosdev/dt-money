import { useState, useEffect } from "react";
import * as domain from "../domain/ledger";
import { useSaved } from "../infrastructure/useSaved";
import { money } from "../ui/money";
export function useWorkspace() {
  type Row = domain.Row;
  const [entries, set] = useSaved<Row[]>("ledger", []),
    [term, search] = useState("");
  const visible = domain.search(entries, term);
  const sum = (rows: Row[]) => money(domain.balance(rows) / 100);
  return { entries, set, term, search, visible, sum };
}
