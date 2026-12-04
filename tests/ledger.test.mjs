import test from "node:test";
import assert from "node:assert/strict";
import * as d from "../src/domain/ledger.ts";
test("ledger rules", () => {
  assert.equal(d.amount("3.05", "-1"), -305);
  assert.equal(d.balance([{ cents: 200 }, { cents: -50 }]), 150);
  assert.throws(() => d.amount("-2", "1"));
});
