import assert from "node:assert";
import * as L from "../live-core.mjs";
import { SAMPLE_STRONG, SAMPLE_WEAK, analyse, claimLines } from "../logic.mjs";
import { readFileSync } from "node:fs";
let n = 0; const ok = (name, fn) => { fn(); n++; console.log("ok -", name); };

ok("radar rewards strong evidence over hype", () => {
  const s = L.radarAxes(analyse(SAMPLE_STRONG)), w = L.radarAxes(analyse(SAMPLE_WEAK));
  assert.equal(s.length, 6);
  assert.ok(s.reduce((a, b) => a + b.value, 0) > w.reduce((a, b) => a + b.value, 0) + 180);
  assert.ok(L.radarPoints(s).every(p => p.x >= 0 && p.x <= 220 && p.y >= 0 && p.y <= 220));
});
ok("links classify demo repo and video", () => {
  const links = L.classifyLinks(["https://github.com/a/b", "https://youtu.be/x", "https://app.vercel.app"]);
  assert.deepEqual(links.map(x => x.kind), ["Repo", "Video", "Live demo"]);
  assert.ok(links.every(x => x.ok));
});
ok("claim support ratio counts supported lines", () => {
  const r = L.supportRatio(claimLines(SAMPLE_STRONG));
  assert.ok(r.total >= 4); assert.ok(r.percent >= 50);
  assert.equal(L.supportRatio([]).percent, 0);
});
ok("judge replay has eight icon steps", () => {
  const steps = L.judgeReplaySteps(analyse(SAMPLE_STRONG));
  assert.equal(steps.length, 8);
  assert.ok(steps.every(s => s.icon && s.verdict));
});
ok("demo script carries score and roadmap", () => {
  const script = L.demoScript({ title: "VibeProof", result: analyse(SAMPLE_STRONG) });
  assert.match(script, /0:10/); assert.match(script, /score \d+ of 100/); assert.match(script, /roadmap/);
});
ok("countdown parts tick down to deadline", () => {
  const c = L.countdownParts(new Date("2027-02-24T00:00:00+05:30"));
  assert.equal(c.days, 0); assert.equal(c.hours, 23); assert.equal(c.done, false);
});
ok("page ships live 3d lab and animated icons, no em dash", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  assert.match(html, /id="live-lab"/); assert.match(html, /proof-cube/);
  assert.match(html, /live\.css/); assert.match(html, /live\.js/);
  assert.match(html, /Judge replay/); assert.match(html, /Evidence radar/);
  assert.ok(!html.includes("\u2014"));
});
console.log(`\n${n} live tests passed`);
