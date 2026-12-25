import assert from "node:assert/strict";
import fs from "node:fs";
import {createRequire} from "node:module";
const require=createRequire(import.meta.url);
const S=require("../super.js");

const a=S.auditLinks({demo:"https://example.com/d",repo:"https://github.com/x/y",video:"https://youtube.com/watch?v=1",tests:8});
assert.equal(a.score,100);assert.equal(a.missing.length,0);
const b=S.auditLinks({demo:"http://x.com",repo:"",video:"",tests:0});
assert.ok(b.score<30&&b.missing.length>=3);
const p=S.judgePlan({minutes:6,claims:12,hasDemo:"yes"});
assert.equal(p.demoSec+p.readSec+p.repoSec+p.limitsSec,360);assert.ok(p.wordBudget>0);
assert.match(S.judgePlan({minutes:2,claims:40,hasDemo:"no"}).verdict,/Trim claims/);

const html=fs.readFileSync(new URL("../index.html",import.meta.url),"utf8");
assert.ok(html.includes("super.css?v=super1224"),"super css cache bust");
assert.ok(html.includes("super.js?v=super1224"),"super js cache bust");
assert.ok(html.includes('id="super-tools"'),"tools section present");
assert.ok(html.includes('href="#super-tools"'),"menu links to tools");
assert.ok(!html.includes("\u2014"),"no em dash in page");
assert.ok(!/Send\semail/.test(html),"no email pill in page");
console.log("vibeproof super tests passed");
