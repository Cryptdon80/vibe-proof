// VibeProof live lab pure logic. No DOM.
const has = (r, id) => Boolean(r?.checks?.find(c => c.id === id)?.ok);

export function radarAxes(result) {
  const r = result || { checks: [], links: [], numbers: [], hype: [] };
  const clean = Math.max(0, 100 - (r.hype?.length || 0) * 22);
  const linkBoost = Math.min(100, (r.links?.length || 0) * 40);
  const numberBoost = Math.min(100, (r.numbers?.length || 0) * 45);
  return [
    { label: "Demo", value: has(r, "demo") ? Math.max(72, linkBoost) : 12 },
    { label: "Repo", value: has(r, "repo") ? 88 : 10 },
    { label: "Tests", value: has(r, "tests") ? Math.max(70, numberBoost) : 14 },
    { label: "Setup", value: has(r, "setup") ? 84 : 16 },
    { label: "Story", value: (has(r, "problem") ? 52 : 10) + (has(r, "dates") ? 38 : 0) },
    { label: "Clean claims", value: clean },
  ].map(a => ({ ...a, value: Math.max(0, Math.min(100, Math.round(a.value))) }));
}

export function radarPoints(axes, size = 220, pad = 34) {
  const c = size / 2, max = c - pad;
  return axes.map((a, i) => {
    const angle = -Math.PI / 2 + (i * Math.PI * 2) / axes.length;
    const d = (a.value / 100) * max;
    return { ...a, x: +(c + Math.cos(angle) * d).toFixed(1), y: +(c + Math.sin(angle) * d).toFixed(1),
      lx: +(c + Math.cos(angle) * (max + 18)).toFixed(1), ly: +(c + Math.sin(angle) * (max + 18)).toFixed(1) };
  });
}

export function classifyLink(raw) {
  let url;
  try { url = new URL(raw); } catch { return { raw, kind: "Link", host: "check format", ok: false }; }
  const h = url.hostname.replace(/^www\./, ""), p = (url.pathname + url.search).toLowerCase();
  let kind = "Evidence";
  if (/github|gitlab|bitbucket/.test(h)) kind = "Repo";
  else if (/youtube|youtu\.be|loom|vimeo/.test(h)) kind = "Video";
  else if (/vercel|netlify|github\.io|railway|render|fly\.dev/.test(h)) kind = "Live demo";
  else if (/devpost|dorahacks|hackquest|kaggle/.test(h)) kind = "Submission";
  else if (/docs|readme/.test(p)) kind = "Docs";
  return { raw, kind, host: h, ok: url.protocol === "https:" || url.protocol === "http:" };
}

export function classifyLinks(links = []) {
  return links.map(classifyLink);
}

export function supportRatio(claims = []) {
  if (!claims.length) return { supported: 0, total: 0, percent: 0 };
  const supported = claims.filter(c => c.supported).length;
  return { supported, total: claims.length, percent: Math.round((supported / claims.length) * 100) };
}

export function judgeReplaySteps(result) {
  const icons = { problem: "user", demo: "play", repo: "code", tests: "flask", limits: "shield", aiUse: "spark", setup: "wrench", dates: "calendar" };
  return (result?.checks || []).map((c, i) => ({
    step: i + 1, id: c.id, icon: icons[c.id] || "check", ok: c.ok,
    title: c.label,
    verdict: c.ok ? "Evidence found. Judge keeps moving." : "Gap found. Fix this before polishing anything else.",
  }));
}

export function demoScript({ title = "My build", result } = {}) {
  const score = result?.score ?? 0;
  const passed = result?.passed ?? 0, total = result?.total ?? 8;
  const missing = (result?.missing || []).map(c => c.label.toLowerCase());
  return [
    `0:00 Open on the live product. Say who it helps and the problem in one sentence.`,
    `0:10 Run the core flow live. No slides first, show the result a user gets.`,
    `0:28 Open the repo and the test result. VibeProof reads ${passed} of ${total} evidence checks present, score ${score} of 100.`,
    `0:42 Show one measured number and how it was measured.`,
    missing.length
      ? `0:50 Close on proof and roadmap. Next release closes: ${missing.slice(0, 2).join("; ")}.`
      : `0:50 Close on proof and roadmap. Every first pass evidence check is present, then name the next release.`,
    `Title card: ${title}. Evidence first, proof pack included.`,
  ].join("\n");
}

export function countdownParts(now = new Date(), deadline = new Date("2027-02-24T23:59:00+05:30")) {
  const ms = Math.max(0, deadline - now);
  const s = Math.floor(ms / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
    done: ms === 0,
  };
}
