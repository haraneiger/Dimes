# The halftime show
- Six parts: the building and the score, how the points were scored, the two teams side by side, one man from each team next to his numbers, and who gets the ball. A part with nothing to say is left out. A tap goes to the next part, Skip leaves. About 38 seconds untouched.
- half.js: keeps what everybody on both teams did (G.hb.m) and every score (G.hb.sc), saved with the game; the graphics; the show itself. It replaces the halftime card in breaks (gbShow 'half'), which is still there if this fails.
- rig.js: a player who moves. The walking picture from heroes/ (w1_1, w2_1, w3_1) is cut at the joints (RG) and turned at each one, so there is no new art and no new download. rgMan(p,kit,left) makes one, rgDraw(o,pose,eyes,smile) draws a pose, rgPut puts him on a canvas. rgWalk is one full stride; rgStride is how far it carries him, so feet don't slide.
- htAct: what he does after he stops, by personality. Every joint is on a spring (htSpring).
- The Dime Network mark (net/) plays after the opening and again on the way back to the game. Without it the club colours do the same job.
- After editing: `python3 half/apply.py` (after breaks/apply.py).
