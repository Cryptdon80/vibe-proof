// VibeProof Plus pure logic. Local, deterministic, no network.
import { analyse, HYPE } from "./logic.mjs";

export function compareDrafts(before = "", after = "") {
  const a = analyse(before), b = analyse(after);
  const gained = b.checks.filter((c, i) => c.ok && !a.checks[i].ok).map(c => c.label);
  const lost = b.checks.filter((c, i) => !c.ok && a.checks[i].ok).map(c => c.label);
  return {
    before: a, after: b, delta: b.score - a.score, gained, lost,
    hypeRemoved: a.hype.filter(h => !b.hype.includes(h)),
    hypeAdded: b.hype.filter(h => !a.hype.includes(h)),
    verdict: b.score > a.score ? "Stronger proof" : b.score < a.score ? "Proof got weaker" : "Same proof level"
  };
}

export function rewriteClaim(sentence = "") {
  const clean = String(sentence).trim().replace(/\s+/g, " ");
  const found = HYPE.filter(h => clean.toLowerCase().includes(h));
  let core = clean;
  for (const h of found) core = core.replace(new RegExp(h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "ig"), "").replace(/\s+/g, " ").trim();
  core = core.replace(/^our\s+/i, "This build ").replace(/\s+([.,])/g, "$1");
  if (!core) core = "This build helps a specific user finish a specific job";
  if (!/[.!?]$/.test(core)) core += ".";
  return {
    found,
    rewrite: core + " Evidence: demo link [paste link], repo [paste link], measured result [number and method], tests [command and result]. Roadmap: [next release step].",
    checklist: ["Name the user", "Add one openable link", "Add one measured number", "State the next release step"]
  };
}

export function sprintPlan({ deadline = "2027-02-24T23:59", hoursPerDay = 4, now = new Date() } = {}) {
  const end = new Date(deadline);
  const ms = end - now;
  const days = Math.max(0, Math.ceil(ms / 86400000));
  const totalHours = Math.round(days * Math.max(0.5, Math.min(16, Number(hoursPerDay) || 4)) * 10) / 10;
  const tasks = [
    ["Lock the user and problem sentence", 0.08],
    ["Build the core loop end to end", 0.34],
    ["Add the failure path and recovery", 0.14],
    ["Tests, sample data and proof pack", 0.16],
    ["Demo video with real clicks", 0.12],
    ["Writeup, links check and final submit buffer", 0.16]
  ].map(([name, share]) => ({ name, hours: Math.round(totalHours * share * 10) / 10, share }));
  return { days, totalHours, tasks, urgent: days <= 3 };
}

export function rubricReadiness(result, weights = {}) {
  const w = { proof: 30, demo: 25, repo: 15, tests: 15, story: 15, ...weights };
  const ok = id => result?.checks?.find(c => c.id === id)?.ok ? 1 : 0;
  const parts = [
    ["Proof and roadmap", ok("limits"), w.proof],
    ["Demo link", ok("demo"), w.demo],
    ["Repo link", ok("repo"), w.repo],
    ["Tests with result", ok("tests"), w.tests],
    ["User and problem", ok("problem"), w.story]
  ];
  const totalWeight = parts.reduce((s, p) => s + p[2], 0) || 1;
  const score = Math.round(parts.reduce((s, p) => s + p[1] * p[2], 0) / totalWeight * 100);
  const weakest = parts.filter(p => !p[1]).sort((a, b) => b[2] - a[2])[0];
  return { score, parts: parts.map(([label, present, weight]) => ({ label, present: !!present, weight })),
    nextLever: weakest ? weakest[0] : "Open every link like a judge", gain: weakest ? Math.round(weakest[2] / totalWeight * 100) : 0 };
}
