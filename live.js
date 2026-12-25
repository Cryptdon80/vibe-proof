import * as V from "./logic.mjs";
import * as L from "./live-core.mjs";

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ICONS = {
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4Z"/>',
  code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13 4l-2 16"/>',
  flask: '<path d="M10 3h4M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/><path d="M7.5 15h9"/>',
  shield: '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6Z"/><path d="m9 12 2 2 4-4"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',
  wrench: '<path d="M14.7 6.3a4.5 4.5 0 0 0-6 6L3 18l3 3 5.7-5.7a4.5 4.5 0 0 0 6-6L14 13l-3-3Z"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
};
const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.check}</svg>`;

function current() {
  const text = $("text")?.value || "";
  return { text, result: V.analyse(text), claims: V.claimLines(text) };
}

function renderRadar(result) {
  const axes = L.radarAxes(result), pts = L.radarPoints(axes);
  const grid = [0.33, 0.66, 1].map(f => {
    const p = L.radarPoints(axes.map(a => ({ ...a, value: f * 100 })));
    return `<polygon class="radar-grid" points="${p.map(x => `${x.x},${x.y}`).join(" ")}"/>`;
  }).join("");
  $("radarSvg").innerHTML = `${grid}
    <polygon class="radar-shape" points="${pts.map(p => `${p.x},${p.y}`).join(" ")}"/>
    ${pts.map(p => `<circle class="radar-dot" cx="${p.x}" cy="${p.y}" r="4"/><text class="radar-label" x="${p.lx}" y="${p.ly}">${esc(p.label)}</text>`).join("")}`;
  $("axisRows").innerHTML = axes.map(a =>
    `<div class="axis-row"><span>${esc(a.label)}</span><span class="bar"><i style="width:${a.value}%"></i></span><b>${a.value}</b></div>`).join("");
}

function renderAll() {
  const { text, result, claims } = current();
  renderRadar(result);

  const links = L.classifyLinks(result.links);
  $("linkBoard").innerHTML = links.length
    ? links.map(l => `<div class="link-row"><span class="kind">${esc(l.kind)}</span><div><b>${esc(l.host)}</b><span>${esc(l.raw)}</span></div></div>`).join("")
    : `<div class="live-empty">No links in the draft yet. Add the live demo first, then the repo, then the video. Judges open links before they read paragraphs.</div>`;

  const ratio = L.supportRatio(claims);
  $("supportFill").style.width = `${ratio.percent}%`;
  $("supportText").textContent = claims.length
    ? `${ratio.supported} of ${ratio.total} claims carry evidence, ${ratio.percent} percent supported.`
    : "Paste a draft and every sentence lands here, green with evidence, pink without.";
  $("heatMap").innerHTML = claims.length
    ? claims.map(c => `<div class="${c.supported ? "" : "bad"}">${esc(c.line)}</div>`).join("")
    : `<div class="live-empty">Claim heatmap is waiting for a draft.</div>`;

  $("scriptOut").textContent = L.demoScript({ title: $("title")?.value || "My build", result });
  $("liveWords").textContent = result.words;
  $("liveLinks").textContent = result.links.length;
  $("liveNumbers").textContent = result.numbers.length;
  $("liveHype").textContent = result.hype.length;
  $("tickerScore").textContent = text.trim() ? `Evidence score ${result.score} of 100` : "Strong sample loaded, tap Check evidence";
  document.documentElement.style.setProperty("--proof-score", result.score);
  renderReplay(result, false);
}

function renderReplay(result, animate) {
  const steps = L.judgeReplaySteps(result);
  $("replayTrack").innerHTML = steps.map(s =>
    `<div class="replay-step ${s.ok ? "ok" : "miss"}" data-step="${s.step}">
       <span class="step-ico">${icon(s.icon)}</span>
       <div><b>${s.step}. ${esc(s.title)}</b><span>${esc(s.verdict)}</span></div>
     </div>`).join("");
  const rows = [...document.querySelectorAll(".replay-step")];
  const bar = $("replayBar");
  if (!animate) {
    rows.forEach(r => r.classList.add("on"));
    bar.style.width = `${(result.passed / result.total) * 100}%`;
    $("replayVerdict").textContent = `${result.passed} of ${result.total} judge stops have evidence. ${result.grade}.`;
    return;
  }
  rows.forEach(r => r.classList.remove("on"));
  bar.style.width = "0%";
  $("replayVerdict").textContent = "Judge is opening your submission now.";
  rows.forEach((row, i) => setTimeout(() => {
    row.classList.add("on");
    bar.style.width = `${((i + 1) / rows.length) * 100}%`;
    if (i === rows.length - 1) {
      $("replayVerdict").textContent = `${result.passed} of ${result.total} judge stops have evidence. ${result.grade}.`;
    }
  }, 420 * (i + 1)));
}

function tickCountdown() {
  const c = L.countdownParts();
  $("cdDays").textContent = c.days;
  $("cdHours").textContent = String(c.hours).padStart(2, "0");
  $("cdMins").textContent = String(c.minutes).padStart(2, "0");
  $("cdSecs").textContent = String(c.seconds).padStart(2, "0");
}

let debounce;
function queueLive() {
  clearTimeout(debounce);
  debounce = setTimeout(() => {
    renderAll();
    if (($("text")?.value || "").trim()) $("check")?.click();
  }, 450);
}

$("text")?.addEventListener("input", queueLive);
$("title")?.addEventListener("input", renderAll);
$("check")?.addEventListener("click", () => setTimeout(renderAll, 60));
$("sampleStrong")?.addEventListener("click", () => setTimeout(renderAll, 60));
$("sampleWeak")?.addEventListener("click", () => setTimeout(renderAll, 60));
$("replayPlay")?.addEventListener("click", () => renderReplay(current().result, true));
$("copyScript")?.addEventListener("click", async e => {
  await navigator.clipboard.writeText($("scriptOut").textContent);
  e.target.textContent = "Copied script";
  setTimeout(() => e.target.textContent = "Copy demo script", 1600);
});
$("copyLinks")?.addEventListener("click", async e => {
  const links = L.classifyLinks(current().result.links);
  await navigator.clipboard.writeText(links.length
    ? links.map(l => `${l.kind}: ${l.raw}`).join("\n")
    : "No evidence links yet. Add demo, repo and video links.");
  e.target.textContent = "Copied links";
  setTimeout(() => e.target.textContent = "Copy link board", 1600);
});

/* Fill the first screen with real proof instead of an empty checker. */
if (!$("text")?.value.trim()) {
  $("title").value = "VibeProof sample";
  $("text").value = V.SAMPLE_STRONG;
  setTimeout(() => { $("check")?.click(); renderAll(); }, 120);
} else {
  renderAll();
}
tickCountdown();
setInterval(tickCountdown, 1000);
