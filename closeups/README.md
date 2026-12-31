# Close-up repairs
- fix.py reads the life and soul sheets named at the top (as they were 2026-12-31) and writes corrected sheets under new names in assets/, plus fix.json (changed data). apply.py puts the names, the data and closeups.js into index.html right after soul. Old sheets stay in assets/.
- Heads: 14 poses had lumps that read as extra ears; they take a clean head from another pose (GIVE). `hd` is how far hair drops to sit on a smaller head. Mouths filed as jersey cloth are now mouths.
- Hug: `hu` is the body without its near arm, `huu` / `hud` the near arm alone (high / low). tvArms in soul/tv.js draws the arms after both bodies, so they lie across the other man's back.
- Helmet: `hs` (helmet overhead) is always bare-headed. `nh` stands with the helmet hanging from his hand.
- Edited in place in index.html only: hrSprite (helmet, hair drop, held helmet). Edited in both places: jersey/jersey.js (jrFront), soul/tv.js, soul/soul.js (SO_BIG), stops/stops.js.
- Running soul/apply.py, life/apply.py or jersey/apply.py puts the old sheets back: run this apply.py after them.
- stops: short gains get no celebration, middling stops now and then and never within three plays of the last, sacks, takeaways and fourth-down stops always; the next snap waits until the last man is done.
