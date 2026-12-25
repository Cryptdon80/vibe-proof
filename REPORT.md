# VibeProof live 3D proof lab, 25 Dec 2026

DoN flagged the live build as empty and dull: giant flat purple circle covering
the float cards, checker empty on open. This build fixes that first screen and
adds a live lab. Fullscreen nav, proof studio, judge tools, colours and clean
copy preserved. No em dash, no admission copy.

## What changed
- Solid rotating 3D proof cube, six faces: Demo, Repo, Tests, Proof, Score,
  Ready. Orbit rings, four animated icon chips, float cards clear of the cube.
- Score seal shrunk to a glass disc below the cube, nothing covered.
- Strong sample preloads and runs on open: score, eight checks, claims and
  proof pack filled immediately. Editing rechecks live while typing, with word,
  link, number and hype counters and a live score ticker.
- Tilt now follows the pointer inside the stage only and resets on leave, so
  the cube is never offset on load.
- Mobile: 3D stage sits right after the call to action on the first screen,
  facts in a compact grid, duplicate float card hidden.
- Live proof lab section with ticking submission countdown:
  1. Judge replay, eight animated icon steps with verdicts and progress bar.
  2. Evidence radar, six axes plus animated bars, moves as you type.
  3. Link health board, demo repo video submission docs classification, copy.
  4. Claim heatmap with support meter, green supported, pink unsupported.
  5. 60 second demo script generator from score and gaps, copy button.
  6. Animated proof path card into checker and proof studio.

## Verified locally
- Tests: core 8, super suite, plus 5, live 7, all pass.
- Anchors: 12 links, 0 missing. Admission scan clean apart from form
  placeholder attributes. No em dash.
- Headless Chrome screenshots checked: vibe-live-mobile.png 390x844 shows
  headline, call to action, cube, icon chips and float cards on first screen;
  vibe-live-desktop.png 1440x950 shows cube, seal at 100 of 100, cards clear.
- DOM dump at #live-lab: judge replay 8 steps on, radar shape rendered,
  evidence score 100 ticker present.

## Files
- Zip: ../vibeproof-live3d.zip, flat root, index.html at root.
  Supersedes vibeproof-plus and vibeproof-sweep zips, deploy this one only.
- New: live.css, live.js, live-core.mjs, tests/live.test.mjs.

## Parent deploy steps
Generic subagent cannot use the live browser, so live deploy is not claimed.
1. Deploy zip to Cryptdon80/vibe-proof with the extract workflow.
2. Verify live https://cryptdon80.github.io/vibe-proof/ on mobile: cube
   rotating on first screen, seal score filled, menu opens fullscreen and
   Live proof lab link lands and closes, replay plays, radar and heatmap move
   when the draft changes, countdown ticks.
3. Email stillj046@gmail.com with the live link noting live 3D proof lab,
   then run top model reviews on the whole live link and email scores.
