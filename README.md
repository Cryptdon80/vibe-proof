# VibeProof

An AI build evidence checker, built as a concept for the AI Vibecoding Hackathon
2027 ($5,000 first prize plus matching AI credits, 21 to 25 Feb 2027, worldwide,
online, free, teams of 1 to 4).

Paste a submission draft and VibeProof marks which claims carry evidence a judge
can open: a specific user, a demo link, a repo, tests with results, proof and roadmap,
plain AI use disclosure, setup steps and build dates inside the window. It flags
hype phrases, marks every sentence supported or unsupported, and generates a
markdown proof pack with a SHA-256 hash. Everything runs locally.

## Status

Prebuilt work is not permitted as the entry. Projects are built in a fresh
repository provided by the organisers from 21 Feb, the idea is due 22 Feb 23:59 IST
and the app 24 Feb 23:59 IST, winners 25 Feb. This build is concept prep only.
The entry version must be rebuilt fresh inside that window, and this checker should
be run on its own submission before sending. The score checks whether proof is
present. It does not prove an app works, and pattern matching can be gamed.

## Run it

Serve the folder over HTTP (ES modules do not load from file URLs in some browsers):

    python3 -m http.server 8000
    # open http://localhost:8000/  and  http://localhost:8000/?sample=1 for the strong sample

## Test it

    node tests.mjs

Eight tests: strong sample far above hype sample, empty text lists every gap, links
and numbers extracted, proof pack keeps limits visible, timeline phases, SHA-256.

## Files

- index.html, styles.css, app.js: the interface. Hamburger becomes an X, menu words
  carry small arrows, modern SVG icons, 3D tilt seal, motion with reduced-motion respect.
- logic.mjs: pure analysis, shared by the page and the tests.
- PROOF.md: implemented, sample and not-yet, in one page.
- screenshots/: desktop and mobile captures, including a scored sample.

## Build plan this prep supports

1. Before 21 Feb: prepare the idea sentence and the evidence log habit only. No prebuild.
2. 21 Feb: start in the fresh repo, commit early and often, record proof as you build.
3. 22 Feb: lock the idea. 24 Feb: submit with demo, repo, tests and limits already written.
4. Run the checker on the final text and fix every unsupported claim before sending.

## Super 2026-12-24

- Evidence link audit: format and host checks for demo, repo and video links, with a copyable checklist. Links are not fetched.
- Judge minute planner: splits a judging slot into demo, reading, repo and limits time with a word budget. Planning maths only.
- Menu: single burger, every menu link closes before the jump and stays closed after scrolling to the top, Escape and outside taps close, aria-expanded and aria-hidden stay in sync.
- Tests: node tests/super.test.mjs covers the new tools, cache busting and page hygiene, alongside the existing core tests.
