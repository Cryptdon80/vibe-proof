import assert from "node:assert";
import * as P from "../plus-core.mjs";
import { SAMPLE_STRONG, SAMPLE_WEAK, analyse } from "../logic.mjs";
import { readFileSync } from "node:fs";
let n=0; const ok=(name,fn)=>{fn();n++;console.log("ok -",name)};
ok("draft compare shows gain and hype removed",()=>{
  const r=P.compareDrafts(SAMPLE_WEAK,SAMPLE_STRONG);
  assert.ok(r.delta>40); assert.ok(r.gained.length>=4); assert.ok(r.hypeRemoved.length>=3);});
ok("claim rewrite removes hype and adds evidence slots",()=>{
  const r=P.rewriteClaim("Our revolutionary platform is production ready for everyone");
  assert.ok(r.found.length>=2); assert.match(r.rewrite,/Evidence:/); assert.ok(!/revolutionary/i.test(r.rewrite));});
ok("sprint plan sums to total hours",()=>{
  const r=P.sprintPlan({deadline:"2027-02-24T23:59",hoursPerDay:4,now:new Date("2026-12-25T12:00:00Z")});
  assert.ok(r.days>50); assert.ok(Math.abs(r.tasks.reduce((s,t)=>s+t.hours,0)-r.totalHours)<0.6);});
ok("rubric readiness names next lever",()=>{
  const r=P.rubricReadiness(analyse(SAMPLE_WEAK));
  assert.ok(r.score<50); assert.ok(r.gain>0); assert.ok(r.nextLever.length>3);});
ok("page keeps fullscreen nav, 3D seal and proof studio",()=>{
  const html=readFileSync(new URL("../index.html",import.meta.url),"utf8");
  assert.match(html,/data-nav="fullscreen"/); assert.match(html,/id="tilt"/);
  assert.match(html,/id="studio"/); assert.match(html,/plus\.js/);
  assert.ok(!html.includes("\u2014"));});
console.log(`\n${n} plus tests passed`);
