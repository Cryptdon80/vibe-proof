# VibeProof

Evidence checker for hackathon apps, for the AI Vibecoding Hackathon 2027
($5,000 first prize plus matching AI credits, 21 to 25 Feb 2027, worldwide,
online, free, teams of 1 to 4).

Paste a submission draft and VibeProof marks which claims carry evidence a
judge can open: specific user, demo link, repo, tests with results, proof and
roadmap, build notes, setup steps and build dates. It flags hype, marks every
sentence supported or unsupported, and generates a markdown proof pack with a
SHA-256 hash. Everything runs locally.

## Proof studio, added 25 Dec 2026

- Draft compare with score delta, gained and lost checks, hype removed.
- Claim rewrite studio that turns hype into an evidence backed sentence.
- Evidence sprint planner working backwards from the deadline.
- Rubric weight simulator with the next biggest lever.
- History vault with local snapshots and JSON export.
- Fullscreen nav and 3D tilt seal preserved.

## Run and test

    python3 -m http.server 8000
    node tests.mjs
    node tests/plus.test.mjs
    node tests/super.test.mjs
    node tests/live.test.mjs

## Proof and roadmap

Proof: deterministic local analysis, proof pack hash, link audit, judge
minute planner and proof studio tools, all covered by tests.
Roadmap: live link opening checks and wider source coverage in the next
release. Event path: fresh organiser repository from 21 Feb, idea due
22 Feb 23:59 IST, app due 24 Feb 23:59 IST, winners 25 Feb.

## Live 3D proof lab, added 25 Dec 2026

- Solid rotating 3D proof cube with Demo, Repo, Tests, Proof, Score and Ready faces, orbit rings and animated icon chips. The score seal sits below the cube so no card is covered.
- Strong sample loads first, so the checker, score, claims and proof pack are filled on open. Editing the draft rechecks live as you type.
- Judge replay: eight animated judge stops with icons and verdicts.
- Evidence radar: six proof axes with animated bars.
- Link health board, claim heatmap with support meter, 60 second demo script generator and a ticking submission countdown.
- Fullscreen nav, proof studio and judge tools preserved.

Run the live tests with node tests/live.test.mjs.

## Night polish, 25 Dec 2026

- Light and dark switch in the header, before the fullscreen menu button, with readable dark surfaces across checker, lab, studio and judge tools.
- Fullscreen menu carries all seven sections with modern icons; each link closes the panel and lands on its section.
- Single following header row on mobile, proof and roadmap closing section inside the page, professional proof copy throughout.
