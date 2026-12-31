# The Blade: the scoreboard
- Two states: big (nobody is playing: kickoff, touchdown, final) and one small shape that never changes size or place during a drive (BL.SL/BL.SR keep it clear of every button that can turn up). CSS transitions move every piece between the two. Keep it calm: it should only move when the ball changes hands or nobody is playing.
- Upright, rounded, in Rubik like the rest of the game (the family is still called Blade in the code). Down and distance sits next to the score of the team with the ball. A yellow label only ever means a flag. Playoffs get silver, the championship gold.
- The small shape lives in the strip under the near sideline: no part of the field is covered. On iPhones resize() moves that sideline up to leave room for the home bar.
- The old #bug is still in the page, hidden. The game writes the clock, downs and scores there and the playbook reads them; the Blade reads them too. T/O moved out of it (its dashes are the timeouts left).
- People on the near sideline are solid all the way across and simply stand behind the bar. Don't fade them there: it looks like they vanish and come back.
- After editing: apply.py, then bump `var B='...'` and version.txt. Font: Barlow Condensed italic, cut down to capitals and digits (FONT-LICENSE).
