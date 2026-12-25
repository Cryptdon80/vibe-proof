import * as V from "./logic.mjs?v=super1224";
const $=id=>document.getElementById(id);
const menuBtn=$("menuBtn"),menu=$("menu");
menuBtn.onclick=()=>{const open=menu.classList.toggle("open");menuBtn.classList.toggle("open",open);
  menuBtn.setAttribute("aria-expanded",open);menuBtn.setAttribute("aria-label",open?"Close menu":"Open menu");menu.setAttribute("aria-hidden",!open);};
menu.querySelectorAll("a").forEach(a=>a.onclick=()=>menuBtn.click());
const tilt=$("tilt"),stage=tilt.parentElement;
stage.addEventListener("pointermove",e=>{const r=stage.getBoundingClientRect();
  const x=Math.max(-.5,Math.min(.5,(e.clientX-r.left)/r.width-.5));
  const y=Math.max(-.5,Math.min(.5,(e.clientY-r.top)/r.height-.5));
  tilt.style.transform=`rotateY(${x*14}deg) rotateX(${-y*11}deg)`;});
stage.addEventListener("pointerleave",()=>{tilt.style.transform="";});
document.querySelectorAll(".panel,.hero").forEach(el=>{el.classList.add("reveal");
  new IntersectionObserver(([e])=>e.isIntersecting&&el.classList.add("in")).observe(el);});
const phase=V.timelineStatus();$("phase").textContent=phase.phase;$("phaseNote").textContent=phase.note;

let pack="";
async function run(){
  const text=$("text").value.trim();
  if(!text){$("meta").textContent="Paste something first, or load a sample. An empty box proves nothing, which is rather the point.";return;}
  const r=V.analyse(text);
  $("score").textContent=r.score;$("grade").textContent=r.grade;
  $("heroScore").textContent=r.score+"/100";$("heroGrade").textContent=r.grade;
  $("ring").style.strokeDashoffset=314-(314*r.score/100);
  $("checks").innerHTML=r.checks.map(c=>
    `<li class="${c.ok?"ok":"miss"}"><span class="dot">${c.ok?"✓":"!"}</span><span>${c.label}</span></li>`).join("");
  const fixes=[...r.missing.map(c=>`Add evidence: ${c.label.toLowerCase()}.`),
    ...r.hype.map(h=>`Remove or prove the phrase "${h}".`),
    ...(r.links.length?[]:["Add at least one openable link, demo first."]),
    ...(r.numbers.length?[]:["Add one measured number and say how you measured it."])];
  $("fixes").innerHTML=fixes.length?fixes.map(f=>`<li>${f}</li>`).join("")
    :"<li>Nothing missing on these checks. Now open every link yourself, like a judge with four minutes.</li>";
  $("meta").textContent=`${r.words} words · ${r.links.length} links · ${r.numbers.length} measured numbers · ${r.passed} of ${r.total} checks passed. Checked locally, nothing uploaded.`;
  const claims=V.claimLines(text);
  $("claimList").innerHTML=claims.length?claims.map(c=>
    `<li class="${c.supported?"supported":"unsupported"}"><b>${c.supported?"Supported":"Unsupported"}</b>${c.line.replace(/</g,"&lt;")}</li>`).join("")
    :'<li class="note">No full claims found. Write in complete sentences a judge can check.</li>';
  pack=V.proofPack({title:$("title").value||"Untitled build",text,result:r});
  $("pack").textContent=pack;
  $("hash").textContent=await V.sha256(pack);
}
$("check").onclick=run;
$("sampleStrong").onclick=()=>{$("title").value="VibeProof sample";$("text").value=V.SAMPLE_STRONG;run();};
$("sampleWeak").onclick=()=>{$("title").value="Hype sample";$("text").value=V.SAMPLE_WEAK;run();};
$("copyPack").onclick=async e=>{if(!pack)await run();if(!pack)return;
  await navigator.clipboard.writeText(pack);e.target.textContent="Copied";setTimeout(()=>e.target.textContent="Copy proof pack",1600);};
$("downloadPack").onclick=async()=>{if(!pack)await run();if(!pack)return;
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([pack],{type:"text/markdown"}));
  a.download="proof-pack.md";a.click();URL.revokeObjectURL(a.href);};
if(new URLSearchParams(location.search).has("sample")) $("sampleStrong").click();
