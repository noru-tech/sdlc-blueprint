import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { createAppServer } from "../src/server.mjs";
import { isAiSummarizerEnabled, summarizeTicket } from "../src/ai/summarizer.mjs";

test("health endpoint responds with security headers", async () => {
  const server = createAppServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  try {
    const res = await fetch(`http://127.0.0.1:${port}/health`);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get("x-content-type-options"), "nosniff");
    assert.equal(res.headers.get("x-frame-options"), "DENY");
    const json = await res.json();
    assert.equal(json.status, "ok");
  } finally {
    server.close();
  }
});

test("ticket summarizer returns EU AI Act Art. 50 disclosure and supports kill switch", async () => {
  const fixtures = JSON.parse(
    readFileSync(new URL("./fixtures/users.fixture.json", import.meta.url), "utf8"),
  );
  assert.ok(fixtures.length >= 1);

  const summary = await summarizeTicket(
    { subject: "SSO login issue", body: "Cannot sign in after certificate rotation." },
    {},
  );
  assert.equal(summary.aiGenerated, true);
  assert.equal(summary.humanReviewRequired, true);
  assert.ok(summary.disclosureText.length > 0);

  assert.equal(isAiSummarizerEnabled({ AI_SUMMARIZER_ENABLED: "false" }), false);
  const disabled = await summarizeTicket(
    { subject: "SSO login issue", body: "Cannot sign in." },
    { AI_SUMMARIZER_ENABLED: "false" },
  );
  assert.equal(disabled.model, "disabled");
  assert.equal(disabled.aiGenerated, false);
});
