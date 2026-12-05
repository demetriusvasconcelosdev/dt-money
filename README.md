# DT Money

Record incoming and outgoing payments and search a local ledger.

## Run locally

Install Node 24.18+ and run `npm install`, `npm run dev` or `npm run build` for a type-checked production bundle.

Transactions are stored in the browser. This study version has no remote backend.

## Project structure

`src/domain/ledger.ts` owns the model rules. The React screen lives in `src/ui` and the entry point mounts it. Browser integration lives in `src/infrastructure`.

## Verification

Run `npm test` and `npm run build` with Node 24 or newer.
