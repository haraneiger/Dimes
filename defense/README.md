# Defender close-ups
After a big defensive play the picture leaves the field about a second after the whistle and goes to the man who made it, from the waist up, and stays on him.

**When.** Kept rare (Haran, 2026-12-31: "worry that they might annoy the user if they happen too often"). Your defense: sacks, takeaways, fourth-down stops, and a pass broken up on third down. One a drive at most (a takeaway or fourth-down stop still gets its own), four sacks and breakups a game, two breakups a game and never on two drives running. Their defense: sacks and takeaways only, on his own, no teammates, two a game. Everything else stays on the field, now and then, as stops/ decides. A tap after 0.7 s skips.
**Length.** About 5 to 8 s including the second on the field. The next play waits (wdTick, dsHold and afterOurPossession all check for it).
**What he does.** Job first (`DF.pbu`, `sackDL`, `sack`, `take`, `stop`), personality second (soul/). Nothing is held still: every beat walks, nods, rocks or pumps.

Where the ideas come from: the finger wag (Jalen Mills, Kyler Gordon after a breakup), crossed-fist lockdown punches (Benjamin St-Juste), tying the knot on his knees with the arms thrown out (Jared Allen's calf roping), sack dances and flexes (Complex's list of 25). Broadcast rules: hold on the face, let a good shot run, ease back when company comes (DGA interviews with NFL directors). No throat slash, no guns.

- `poses.py` + `recipe.json` build 12 poses from existing drawings (ao arms wide, fx planted flex, rp/ra knot, fw0/fw1 finger wag, and H versions for linemen). It reads the sheet closeups/fix.py made and writes a new asset and `poses.json`.
- `apply.py` runs after closeups/apply.py and stops/apply.py and sets SO_SRC. If closeups/apply.py runs again, run this again.
- `soul/tv.js` learned the scene kind `def` (turf with yard lines, its own camera height, softer background). `stops/stops.js`: an ordinary tackle no longer gets a scene, so the tackler gets up and jogs back instead of standing sideways.
