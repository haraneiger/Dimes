# The highlight tape
- tape.js builds the video (apply.py was a one-time step). cam.js is its camera; after editing it run `python3 tape/cam.py`.
- The camera never moves its feet and never changes zoom during a play. It only pans (smoothed, a little ahead of the man) and tilts. Keep it that way: the stands are painted at a size taken from the camera, so any change of scale mid-play makes the crowd slide against the yard lines.
- TPC.e / TPC.q are only set while a highlight frame is being drawn. Normal play never sees them.
- tcCrowd: the stands stay calm during the play and get up on a score, a pick or a muff.
