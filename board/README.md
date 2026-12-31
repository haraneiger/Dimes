# The Blade: the scoreboard
- One bar, four shapes: big (nobody is playing: kickoff, touchdown, final), slim (during a play), tight and mini (before the snap, between the play card and SNAP). blTick picks the shape from the room between whatever buttons are showing, and CSS transitions move every piece, so it reshapes instead of swapping.
- It leans right on our ball and left on theirs. Down and distance sits next to the score of the team with the ball. A yellow label only ever means a flag. Playoffs get silver, the championship gold.
- Slim, tight and mini live in the strip under the near sideline: no part of the field is covered. On iPhones resize() moves that sideline up to leave room for the home bar.
- The old #bug is still in the page, hidden. The game writes the clock, downs and scores there and the playbook reads them; the Blade reads them too. T/O and the special-window icon moved out of it.
- blHide fades people on the near bench where they pass behind the bar (used in life/life.js lfPut).
- After editing: apply.py, then bump `var B='...'` and version.txt. Font: Barlow Condensed italic, cut down to capitals and digits (FONT-LICENSE).
