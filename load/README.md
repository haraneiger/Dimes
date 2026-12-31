# Loading and the first minute
index.html is now about 1.5 MB. Big art and sound live in assets/, named by content (load/split.py moved them out; load/atlas.py makes the player sheets).
- To change a file in assets/: save the new one under a NEW name and update its path in index.html. Never overwrite one: phones keep them for good. Leave old files in place for a few weeks so open games can still reach them.
- Players: ATLAS_SRC is [full sheet, differences for tone 2, differences for tone 3]. ART.ready turns true when all three are in; ART.got counts them.
- Sound is fetched with netBytes() after ART.ready.
- start.js: the Play now button (ACT.firstplay, TUT.fr), the wait screen, the home screen prompt (once, after the first finished game, localStorage dime.a2hs) and saving assets for offline.
- After editing start.js, start.css or stats.js: bump `var B='...'` and version.txt, then run load/apply.py, then stats/apply.py.
- index.html no longer works on its own: anywhere it's copied (such as the Claude artifact) needs assets/ beside it.
- Opened in the background (Dec 31): iOS drops the game when it's off screen, then reopens it with nobody looking. whenSeen() holds big art (players, stands, helmets, heroes, life, soul, kicks) until the page is visible or touched, so that costs about 17 MB instead of 171. Wrap any new big image in whenSeen() too. The updater never reloads in the background, and reloads by itself only once per new version.
