import assert from "node:assert/strict";
import { test } from "node:test";
import { checkRateLimit } from "../src/features/contact/rate-limit.ts";
import { validateContact } from "../src/features/contact/schema.ts";

const valid = { name: " Alex ", email: "alex@example.com", projectType: "redesign" };

test("accepts a valid message and trims it", () => {
  assert.deepEqual(validateContact(valid), {
    ok: true,
    data: { name: "Alex", email: "alex@example.com", projectType: "redesign", plan: null },
  });
});

test("reports every invalid field", () => {
  const result = validateContact({ name: "", email: "nope", projectType: "hack" });
  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.deepEqual(Object.keys(result.errors), ["name", "email", "projectType"]);
  }
});

test("treats non-string values as missing", () => {
  const result = validateContact({ name: { $ne: 1 }, email: [], projectType: 1 });
  assert.equal(result.ok, false);
});

test("keeps a known plan and drops an unknown one", () => {
  const planFor = (plan: string) => {
    const result = validateContact({ ...valid, plan });
    return result.ok && result.data.plan;
  };
  assert.equal(planFor("growth"), "growth");
  assert.equal(planFor("free"), null);
});

test("rate limit blocks the sixth request, then resets", () => {
  for (let i = 0; i < 5; i++) assert.equal(checkRateLimit("ip", 1000), 0);
  assert.equal(checkRateLimit("ip", 1000), 600);
  assert.equal(checkRateLimit("other", 1000), 0);
  assert.equal(checkRateLimit("ip", 1000 + 600_000), 0);
});
