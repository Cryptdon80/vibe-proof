// VibeProof pure logic. No DOM. Imported by app.js and tests.mjs.
export const CHECKS = [
  ["problem","A specific user and problem, in one sentence",/\b(for|helps|user|team|student|shop|creator|developer)\b/i],
  ["demo","A demo link or recording a judge can open",/(https?:\/\/|demo|video|youtube|loom)/i],
  ["repo","A repository link with the code in it",/(github\.com|gitlab|repository|repo\b)/i],
  ["tests","Tests or a test command with a result",/(\btest(s|ed|ing)?\b|npm test|pytest|passed|failing)/i],
  ["limits","Honest limits, sample data, or not-yet list",/(limit|not yet|sample|mock|demo data|known issue|does not)/i],
  ["aiUse","How AI tools were used, named plainly",/(ai|model|agent|copilot|claude|gpt|prompt)/i],
  ["setup","Setup steps a stranger can follow",/(install|setup|run|clone|npm|pip|open index)/i],
  ["dates","Build dates inside the event window",/(21|22|23|24) feb|february|commit|fresh repo/i],
];
export const HYPE = ["guaranteed","100%","production ready","revolutionary","game changer","flawless","zero bugs","everyone will","millions of users","fully automated everything"];
export function analyse(text=""){
  const t=String(text), low=t.toLowerCase();
  const checks=CHECKS.map(([id,label,re])=>({id,label,ok:re.test(t)}));
  const hype=HYPE.filter(h=>low.includes(h));
  const links=(t.match(/https?:\/\/[^\s)]+/g)||[]);
  const numbers=(t.match(/\b\d+(\.\d+)?\s*(%|ms|s|users|tests?|passed)\b/gi)||[]);
  const passed=checks.filter(c=>c.ok).length;
  let score=Math.round(passed/checks.length*100)-hype.length*7;
  if(links.length===0)score-=8; if(numbers.length===0)score-=5;
  score=Math.max(0,Math.min(100,score));
  const missing=checks.filter(c=>!c.ok);
  const grade=score>=85?"Judge ready":score>=65?"Close, close the gaps":score>=40?"Claims ahead of evidence":"Not submittable yet";
  return {checks,passed,total:checks.length,hype,links,numbers,score,grade,missing,
    words:t.trim()?t.trim().split(/\s+/).length:0};
}
export function claimLines(text=""){
  return String(text).split(/\n|(?<=\.)\s+/).map(s=>s.trim()).filter(s=>s.length>18)
    .map(line=>({line, supported:/(https?:\/\/|\btest|\bpassed\b|\bsample\b|\blimit|\bnot yet\b|\d+\s*(ms|%|tests?))/i.test(line)}));
}
export function timelineStatus(now=new Date()){
  const idea=new Date("2027-02-22T23:59:00+05:30"), app=new Date("2027-02-24T23:59:00+05:30"),
        start=new Date("2027-02-21T00:00:00+05:30");
  if(now<start)return{phase:"Before the window",note:"Prep the idea and the evidence habits. Do not prebuild the app. The build belongs in the fresh repo you are given on 21 Feb."};
  if(now<=idea)return{phase:"Idea window open",note:"Lock the idea by 22 Feb, 23:59 IST. Start the evidence log on day one."};
  if(now<=app)return{phase:"Build window open",note:"App due 24 Feb, 23:59 IST. Record proof as you build, not after."};
  return{phase:"Window closed",note:"Winners are announced 25 Feb. Keep the proof pack for the next event."};
}
export function proofPack({title="Untitled build",text="",result}){
  const r=result||analyse(text);
  const rows=r.checks.map(c=>`- [${c.ok?"x":" "}] ${c.label}`).join("\n");
  const hype=r.hype.length?r.hype.map(h=>`- Remove or prove: "${h}"`).join("\n"):"- None found.";
  return `# ${title} - proof pack\n\nEvidence score: ${r.score}/100 (${r.grade}). This score checks whether proof is present. It does not prove the app works.\n\n## Evidence present\n${rows}\n\n## Links found\n${r.links.length?r.links.map(l=>"- "+l).join("\n"):"- None. Add the demo and repo links."}\n\n## Numbers claimed\n${r.numbers.length?r.numbers.map(n=>"- "+n).join("\n"):"- None. Add one measured number with how you measured it."}\n\n## Hype to remove or prove\n${hype}\n\n## Honest limits to write before submitting\n- What is sample or mock data:\n- What does not work yet:\n- What breaks first at scale:\n\n## AI use, stated plainly\n- Tools used:\n- What the human decided:\n- How output was checked:\n`;
}
export async function sha256(text){
  const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(String(text)));
  return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("");
}
export const SAMPLE_STRONG=`VibeProof helps a solo builder prove an AI built app really works before a judge opens it.
Demo: https://example.com/demo and repo: https://github.com/example/vibeproof
Built in the fresh repo from 21 Feb, idea locked 22 Feb, commits show the build.
Tests: npm test, 14 tests passed, checker runs in 38 ms on the sample pack.
Setup: clone the repo, run npm test, open index.html. No install needed.
AI use: an AI agent wrote code with me, I chose the checks and verified every score by hand.
Limits: sample data only, not yet connected to any judging platform, does not verify that a demo video is real.`;
export const SAMPLE_WEAK=`Our revolutionary AI platform is production ready and guaranteed to help everyone.
It is 100% flawless with zero bugs and millions of users will love it.
Fully automated everything for every team, game changer for the future.`;
