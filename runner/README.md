# runner/: their ball carriers play and get tackled like yours
`python3 runner/apply.py` puts runner.js into index.html right after defense/. Safe to repeat. Two one-line edits live in stops/stops.js (carrier held until 1.95 s) and tackle/tackle.js (short yardage reads their sticks on their drives).
- The contact itself (struggle, broken tackles, falls) was always the same code and the same numbers for both teams. Don't add a second set.
- New: one juke at most per play, against a single defender square in front; a dive at the goal line or the sticks on third and fourth down; he gets up and jogs before the next play is set (2.6 s after an ordinary tackle, was 1.7).
- Balance, measured with `python3 runner/sim.py ROOT SECS LABEL [JS]` (their drives, real engine, no drawing): points a drive 1.95 before (346 drives), 2.00 after (835).
