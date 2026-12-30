# Who the players are
- soul.js: six personalities, bonds and handshakes, moments the game remembers, touchdown scenes, sideline habits, close-ups between plays, the story on the player card, feed posts. None of it changes how anyone plays.
- soul.css: the close-ups and the handshake picker. src/: SpriteCook pose sheets (names ending in H are the lineman versions). build.py packs them into soul.png and soul.json, same format as heroes/ and life/.
- After editing: build.py (only if the art changed), then apply.py, then bump `var B='...'` and version.txt. If life/ or jersey/ apply.py is run, run this one after it.
- Saved in the season as S.soul {b: bonds, m: moments, p: changed personalities, was: who played here, td: has scored}. This game's part is G.sb and joins the season in seasonFinal. Saves without it just start empty.
- Knobs at the top of soul.js: SO_SHAKE (touchdowns for a handshake), SO_DUO, SO_W (how common each personality is per position).
- It wraps lfTd, lfSidePose, tdStart, tdTick, muZoom, wdTick, seasonTally, seasonFinal, ofFinish, grLine, fdAmbient. Off with reduced motion on.
- Dances: SO_DANCE (griddy, dab, folks, whip into nae nae), poses and timing taken from footage of the real ones. Always one man on his own: SO_SIG says which personalities do which, SO_END how he finishes, SO_WATCH how the teammate watches. The griddy travels (SO_GO yards a second, K.so.go is its path). A pose with 'a' in its data has hands drawn in front of the helmet (green channel of the lower half of the sheet).
