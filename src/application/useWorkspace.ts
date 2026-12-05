import { useState, useEffect } from "react";
import * as domain from "../domain/ledger";
import { useSaved } from "../infrastructure/useSaved";

export function useWorkspace() {
  type Row = domain.Row;
  const [entries, set] = useSaved<Row[]>("ledger", []),
    [term, search] = useState("");
  const visible = domain.search(entries, term);

  return { entries, set, term, search, visible };
}
