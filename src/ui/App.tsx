import React, { useEffect, useState } from "react";
import * as domain from "../domain/ledger";
import { useWorkspace } from "../application/useWorkspace";
import { money } from "./money";
export function App() {
  const { entries, set, term, search, visible } = useWorkspace();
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
            <h2>{money(domain.balance(list) / 100)}</h2>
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
              cents: domain.amount(
                String(f.get("value")),
                String(f.get("sign")),
              ),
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
