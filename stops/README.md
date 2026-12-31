# stops/: defenders react after a play
`python3 stops/apply.py` puts stops.js into index.html after suit/. Needs soul/, life/ and heroes/. Safe to repeat.
- Both defenses, live plays only. Size of the reaction: 3 sack, takeaway, fourth-down stop; 2 loss, third-down stop, ball knocked down; 1 short gain; 0 he just gets up.
- What he does comes from his personality (DS_BIG, DS_MID). Level 2 and 3 push the camera in, and the playbook waits for them (dsHold: 2.05 s and 2.75 s after the whistle). A tap skips. On their drives the next snap waits.
- No jersey numbers out here (dsWho), to match the men in the play.
- Their touchdowns use the broadcast camera in soul/tv.js: `S.opp`, shorter, and `S.mute` when it's your crowd.
