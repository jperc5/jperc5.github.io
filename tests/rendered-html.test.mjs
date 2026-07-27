import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the jperc homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>jperc — Building knowledge brick by brick<\/title>/i);
  assert.match(html, /Building knowledge\./);
  assert.match(html, /Brick by brick\./);
  assert.match(html, /How jperc gets built\./);
  assert.match(html, /Power × time = energy\./);
  assert.match(html, /Energy calculator/);
  assert.match(html, /Commercial office energy model/);
  assert.match(html, /Student personal project/);
  assert.match(html, /fictional commercial building/);
  assert.match(html, /not for construction or permitting/);
  assert.match(html, /Binary arithmetic made easy/);
  assert.match(html, /watch\?v=R3G0mjN8PBs/);
  assert.match(html, /jperc resources/i);
  assert.match(html, /Download worksheet/);
  assert.match(
    html,
    /href="\/resources\/binary-arithmetic-challenge-worksheet\.pdf"/,
  );
  assert.doesNotMatch(html, /Worksheet coming soon|PDF pending/);
  assert.match(html, /src="\/jperc-logo\.png"/);
  assert.match(html, /href="https:\/\/www\.youtube\.com\/@jperc5"/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
});
