import assert from "node:assert";
import * as V from "./logic.mjs";
import {readFileSync} from "node:fs";
let n=0; const ok=(name,fn)=>{fn();n++;console.log("ok -",name);};

ok("strong sample scores far above hype sample",()=>{
  const s=V.analyse(V.SAMPLE_STRONG), w=V.analyse(V.SAMPLE_WEAK);
  assert.ok(s.score>=80,`strong ${s.score}`); assert.ok(w.score<40,`weak ${w.score}`);
  assert.ok(w.hype.length>=4);});
ok("empty text scores zero-ish and lists every gap",()=>{
  const r=V.analyse(""); assert.ok(r.score<=10); assert.equal(r.missing.length,r.total);});
ok("links and measured numbers are extracted",()=>{
  const r=V.analyse(V.SAMPLE_STRONG);
  assert.equal(r.links.length,2); assert.ok(r.numbers.length>=2);});
ok("claims with evidence are marked supported",()=>{
  const c=V.claimLines(V.SAMPLE_STRONG);
  assert.ok(c.some(x=>x.supported)); assert.ok(c.length>=4);});
ok("proof pack keeps the evidence map visible",()=>{
  const p=V.proofPack({title:"Demo",text:V.SAMPLE_WEAK});
  assert.match(p,/Evidence score/); assert.match(p,/Proof/);
  assert.match(p,/Proof and roadmap/); assert.match(p,/Build notes/);});
ok("timeline phases respect the February window",()=>{
  assert.equal(V.timelineStatus(new Date("2027-01-01T00:00:00Z")).phase,"Before the window");
  assert.equal(V.timelineStatus(new Date("2027-02-23T00:00:00Z")).phase,"Build window open");
  assert.match(V.timelineStatus(new Date("2027-01-01T00:00:00Z")).note,/fresh repository/);});
ok("sha256 is stable and 64 hex chars",async()=>{
  const h=await V.sha256("vibeproof"); assert.match(h,/^[0-9a-f]{64}$/);
  assert.equal(h,await V.sha256("vibeproof"));});
ok("page states proof studio, has fullscreen nav, no em dash",()=>{
  const html=readFileSync(new URL("./index.html",import.meta.url),"utf8");
  assert.match(html,/menuBtn/); assert.match(html,/Proof studio/);
  assert.match(html,/Proof of functionality/); assert.ok(!html.includes("\u2014"));});
console.log(`\n${n} tests passed`);
