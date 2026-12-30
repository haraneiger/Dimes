# What the players do between moments
- life.js: the sidelines (benches, coolers, coaches, the trainer) and the touchdown celebrations.
- cam.js: the player cam on the title screen. life.css: its styles.
- src/: the SpriteCook pose sheets. build.py turns them into life.png and life.json, in the same recolourable format as heroes/.
- After editing: build.py (only if the art changed), then apply.py, then jersey/ (see its README), then bump `var B='...'` and version.txt.
- hrSprite, the hero draw wrapper, render_ and the offline asset list in index.html have small hooks for this (look for LF).
- Everything falls back to the old behaviour with reduced motion on, or until the sheet has loaded.
