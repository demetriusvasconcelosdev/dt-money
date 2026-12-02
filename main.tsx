import "./style.css";
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";

function useSaved<T>(name: string, initial: T) {
  const [state, set] = useState<T>(
    () => JSON.parse(localStorage.getItem(name) || "null") ?? initial,
  );
  useEffect(
    () => localStorage.setItem(name, JSON.stringify(state)),
    [name, state],
  );
  return [state, set] as const;
}
function money(amount: number) {
  return amount.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
function App() {
  type Row = { name: string; category: string; cents: number; date: string };
  const [entries, set] = useSaved<Row[]>("ledger", []),
    [term, search] = useState("");
  const visible = entries.filter((x) =>
    (x.name + x.category).toLowerCase().includes(term.toLowerCase()),
  );
  const sum = (rows: Row[]) =>
    money(rows.reduce((s, x) => s + x.cents, 0) / 100);

  return (
    <>
      <header>
        <b>◈　DT Money</b>
        
      </header>
      <div className="grid">
        {[
          visible.filter((x) => x.cents > 0),
          visible.filter((x) => x.cents < 0),
          visible,
        ].map((list, i) => (
          <article key={i}>
            <small>{["Entradas", "Saídas", "Saldo"][i]}</small>
            <h2>{sum(list)}</h2>
          </article>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          set([
            {
              name: String(f.get("name")),
              category: String(f.get("category")),
              cents:
                Number(f.get("sign")) *
                Math.round(100 * Number(f.get("value"))),
              date: new Date().toLocaleDateString("pt-BR"),
            },
            ...entries,
          ]);
          e.currentTarget.reset();
        }}
      >
        <label>
          Descrição
          <input name="name" required />
        </label>
        <div className="grid">
          <label>
            Categoria
            <input name="category" required />
          </label>
          <label>
            Valor
            <input required name="value" type="number" min=".01" step=".01" />
          </label>
          <label>
            Tipo
            <select name="sign">
              <option value="1">Entrada</option>
              <option value="-1">Saída</option>
            </select>
          </label>
        </div>
        <button>Adicionar</button>
      </form>
      <label>
        Buscar
        <input onChange={(e) => search(e.target.value)} />
      </label>
      {visible.map((x, i) => (
        <article key={i} className="row">
          <small>
            {x.date} • {x.category}
          </small>
          {x.name}
          <b>{money(x.cents / 100)}</b>
          <button onClick={() => set(entries.filter((v) => v !== x))}>
            Excluir
          </button>
        </article>
      ))}
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
