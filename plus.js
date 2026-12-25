import * as P from "./plus-core.mjs";
import { analyse, SAMPLE_STRONG } from "./logic.mjs";
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function currentText(){return $("text")?.value.trim()||SAMPLE_STRONG}

function renderCompare(){
  const r=P.compareDrafts(currentText(),$("vpAfter").value.trim()||SAMPLE_STRONG);
  $("vpCompareOut").innerHTML=`<b>${esc(r.verdict)}: ${r.before.score} to ${r.after.score} (${r.delta>=0?"+":""}${r.delta})</b>\n`+
    (r.gained.length?`Gained: ${esc(r.gained.join("; "))}\n`:"")+
    (r.lost.length?`Lost: ${esc(r.lost.join("; "))}\n`:"")+
    (r.hypeRemoved.length?`Hype removed: ${esc(r.hypeRemoved.join(", "))}`:"No hype removed yet.");
  $("vpCompareBar").style.width=r.after.score+"%";
}
function renderRewrite(){
  const r=P.rewriteClaim($("vpClaim").value);
  $("vpRewriteOut").textContent=r.rewrite+"\n\nCheck: "+r.checklist.join(" · ")+(r.found.length?"\nRemoved hype: "+r.found.join(", "):"");
}
function renderSprint(){
  const r=P.sprintPlan({deadline:$("vpDeadline").value,hoursPerDay:+$("vpHours").value});
  $("vpSprintOut").innerHTML=`<b>${r.days} days left · ${r.totalHours} focused hours</b>${r.urgent?" · Protect the submit buffer now.":""}\n`+
    r.tasks.map(t=>`• ${esc(t.name)}: ${t.hours}h`).join("\n");
}
function renderRubric(){
  const weights={proof:+$("vpWProof").value,demo:+$("vpWDemo").value,repo:+$("vpWRepo").value,tests:+$("vpWTests").value,story:+$("vpWStory").value};
  const r=P.rubricReadiness(analyse(currentText()),weights);
  $("vpRubricOut").innerHTML=`<b>Weighted readiness ${r.score}/100</b>\nNext lever: ${esc(r.nextLever)}${r.gain?` (+${r.gain} points)`:""}\n`+
    r.parts.map(p=>`${p.present?"✓":"○"} ${esc(p.label)} · weight ${p.weight}`).join("\n");
  $("vpRubricBar").style.width=r.score+"%";
}
function history(){try{return JSON.parse(localStorage.getItem("vibeproof-history")||"[]")}catch{return[]}}
function renderHistory(){
  const h=history();
  $("vpHistoryOut").innerHTML=h.length?h.slice(-6).reverse().map(x=>`<div class="plus-check"><span><b>${esc(x.title)}</b> · ${x.score}/100<br><small>${esc(x.at)}</small></span></div>`).join(""):"No snapshots saved on this device yet.";
}
$("vpCompare")?.addEventListener("click",renderCompare);
$("vpRewrite")?.addEventListener("click",renderRewrite);
$("vpCopyRewrite")?.addEventListener("click",async e=>{renderRewrite();await navigator.clipboard.writeText($("vpRewriteOut").textContent);e.target.textContent="Copied";setTimeout(()=>e.target.textContent="Copy rewrite",1400)});
["vpDeadline","vpHours"].forEach(id=>$(id)?.addEventListener("input",renderSprint));
["vpWProof","vpWDemo","vpWRepo","vpWTests","vpWStory"].forEach(id=>$(id)?.addEventListener("input",renderRubric));
$("text")?.addEventListener("input",()=>{renderCompare();renderRubric()});
$("vpSave")?.addEventListener("click",()=>{
  const r=analyse(currentText());const h=history();
  h.push({title:$("title")?.value||"Untitled build",score:r.score,at:new Date().toLocaleString()});
  localStorage.setItem("vibeproof-history",JSON.stringify(h.slice(-30)));renderHistory();
});
$("vpExport")?.addEventListener("click",()=>{
  const blob=new Blob([JSON.stringify({exportedAt:new Date().toISOString(),history:history(),current:analyse(currentText())},null,2)],{type:"application/json"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="vibeproof-history.json";a.click();URL.revokeObjectURL(a.href);
});
renderCompare();renderRewrite();renderSprint();renderRubric();renderHistory();
