**Live on main since Dec 23. See club/MERGE.md for the status.**

# Build order for this branch
To rebuild on an index.html that lacks these: `python3 ratings/apply.py index.html a.html` and `python3 offseason/apply.py a.html merged.html`.
**ratings/**: player ratings and traits decide speed, separation, accuracy, catching, blocking, tackling and kicking during plays (76 = plays exactly like before; off in the tutorial; also shifts simmed opponent drives). If apply.py stops, the printed line in the play engine changed: make the same small edit there by hand.

# Offseason
Seasons now run into each other in the same save slot: stay or leave, wrap, re-sign, Free Agency Night, draft, camp, next year.
- `off.js`: the league between seasons (aging, contracts, cap, other teams, draft, screens). `fa.js`: the free agency show. `fa.css`: styles for both.
- Needs the Club tab and theme music first (branch club-tab), then: `python3 offseason/apply.py index.html merged.html`. Leave off `--preview` for the real game (it adds a test button on the home screen).
- Goes at the very end of the main script, after the Club and the music. It wraps genRoster, unpackSeason, navBar, szRender, musScene and several ACT handlers, and replaces ACT.nextseason.
- Saves: a season that came from an offseason carries the whole league in `S.lg`; an offseason in progress is `S.off`. Older saves work, their first offseason makes up contracts.
- Known gaps: draft night is a plain board (the big show comes next), no training centre yet, no trades.


## Draft Night (branch draft-night, not live yet)
Built into offseason/fa.js on the same stage (F.dr = the real draft, see ofDraftShow in off.js). index.html on this branch already contains it; version not bumped.
