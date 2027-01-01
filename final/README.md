# After the whistle
- The end of a game as a broadcast: the final goes up and the teams shake hands (five seconds, or a tap), then the postgame show plays over a result that is already settled and saved. Parts: the building and the final score, the highlights, the player of the game next to his numbers, the two teams side by side, and what it means for the standings. A part with nothing to say is left out. A tap goes to the next part (or the next play), Skip leaves.
- Highlights: fnShots turns the plan from tape/ (every score, then the biggest plays) into the film, in order, by quarter. Plays run at real speed with the game's own score strip and result graphic. Only filmed plays are in it: Haran found lists of scores nobody can watch confusing, so a field goal or a simmed score only shows in the strip. The play of the game closes it, slow through the moment and over the line, from the same low camera as the replays during a game (never the behind view: its stadium looks different).
- The list (Highlights on the result): every play by quarter with a still. Tap one to watch from there.
- The result: fnRes writes it for played, simmed, playoff and quick games. Grades, props and the gate come from the same places as before.
- The shared video (shBuild) uses the same graphics, tall.
- Uses half/ (htShow's look, htDraw, htStar, htTeams, rig.js), breaks/ (gbBox), net/ (dnWipe, dnCoin). Those keep working without this folder, and so does the old ending.
- After editing: `python3 final/apply.py` (after net/apply.py; own tag before the stats).
