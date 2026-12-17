import { useState } from "react";
import * as domain from "../domain/ledger";
import { useSaved } from "./useSaved";

import type { StoragePort } from "../application/persistence";
export function useWorkspace(store: StoragePort) {
  type Row = domain.Row;
  const [entries, set] = useSaved<Row[]>(store, []),
    [term, search] = useState("");
  const visible = domain.search(entries, term);

  function record(row: Row) {
    set((current) => [row, ...current]);
  }
  function remove(row: Row) {
    set((current) => current.filter((item) => item !== row));
  }
  return { record, remove, term, search, visible };
}
