# The camera operator
- cam.js: a lens over the old camera. BC.z is how tight, BC.k which line on the grass stays put, BC.o how far the picture slides up. (1,0,0) is exactly the old view. Shots are chosen in bcShot, sizes in BC_SHOT.
- Before the snap a little tight; wide the moment it's snapped on a pass, and still while you aim and while the ball is in the air; in on the runner, as long as the nearest two defenders stay in the picture; back to the old view whenever the playbook is up.
- slingAim is always worked out in the old view, so the same pull is the same throw at any zoom. Keep it that way.
- Off for the kicks themselves, the tutorial, touchdowns, the QB cam and reduced motion.
- After editing: apply.py (after board/apply.py if that was run), then bump `var B='...'` and version.txt.
- Their drives (WD) get the same shots; their kicks stay wide. The picture is mirrored in proj, so the lens needs nothing special.
- Returns (bcRet): interceptions, punts and kickoffs push in like a run, against whoever is chasing; a loose ball already has its own close-up (muZoom), so the lens only settles on the pile after it. Kicks in the air stay wide.
- Paint on the grass (drawGround) is only skipped when all of it is off screen, and each row samples the paint it covers. Check both when the lens changes: a one-corner cutoff made the left end zone's name blink with the zoom.
