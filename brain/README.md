# brain: opponents that play football

- `brain.js` fronts, fifteen defensive calls, disguises, the coordinator (situation + your film), their quarterback and play calls
- `table.json` what every play gains against every call, measured by `table.py` in the real game. Rebuild it if the physics or the calls change
- `apply.py` puts it into `../index.html` as the last block of the game script. Safe to run again

The coordinator never sees the play you picked. He knows your formation, down, distance, clock, score and your last 90 snaps (`SEASON.film`, or `dime.film` for quick games), with tonight's snaps counting most.
Motion is honest: if a defender follows, it's man. The tutorial, kicks and the title screen still use the old defense.
