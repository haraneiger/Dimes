# The breaks: ends of quarters, two-minute warning, halftime and the gaps between plays
- `clockRun` and `endQuarter` note that a break is due (BRK.k). It is shown at the next dead ball by `gbShow`, never during a play or before a touchdown's try. One tap skips it. A break passed inside a simmed drive isn't shown; halftime is.
- G.hb keeps both teams' yards, third downs, turnovers and possession for halftime, and is saved with the game. A game saved before this existed shows no numbers (hb.x).
- The old three-second halftime card in club is switched off here.
- Also: kick returns, tries and changes of possession move on without a tap; players walk instead of freezing; their big plays and third downs get a longer beat; the playbook is hidden until the coin toss; thumb hints stop after two games.
- `gbSky` is called from tvBack in soul/tv.js, so the touchdown close-up has the game's own sky.
- Ends of the 1st and 3rd quarters and the two-minute warning share one small card over the field (gbSeg, BRK.k 'q' or 'two'), about three seconds, a tap skips it. A quarter that ends inside a simmed drive shows as the new quarter with the time left.
- After editing: `python3 breaks/apply.py` (after crowd/apply.py).
- A card never cuts into a replay: `gbFree` asks `rbBusy` (book/book.js), which is true while a replay runs, for 0.4 s after the logo wipes it away, and when one is about to start. So the order is play, replay, logo, then the card.
- A card that opens as their watched drive ends leaves your last play on the field. `P.settled` (frame loop in index.html) keeps that play from counting twice; before it, the other team was handed the ball again after your next play.
