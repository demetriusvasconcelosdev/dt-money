# DT Money

Record incoming and outgoing payments and search a local ledger.

## Run locally

Install Node 24.18+ and run `npm install`, `npm run dev` or `npm run build` for a type-checked production bundle.

Transactions are stored in the browser. This study version has no remote backend.

## Project structure

`src/domain/ledger.ts` owns the model rules. The React screen lives in `src/ui` and the entry point mounts it. Browser integration lives in `src/infrastructure`. The application defines a storage port and validates restored state. React hooks in `src/ui` bind it to the browser adapter.

## Verification

Run `npm test` and `npm run build` with Node 24.18 or newer.

<!-- fluxo -->
## Fluxo da aplicação

Registre uma entrada de R$ 750,00 na categoria Trabalho. Compare o saldo antes e depois e localize o lançamento pela descrição.

**1. Resumo sem lançamentos**

![Resumo sem lançamentos](docs/fluxo/1.png)

**2. Entrada de Design do site e saldo atualizado**

![Entrada de Design do site e saldo atualizado](docs/fluxo/2.png)
<!-- /fluxo -->
