# STATUS (Dec 23): everything here is live on main

main's index.html already contains the Club, the theme music, the confetti fix, ratings during plays, the offseason, Draft Night, and the new player art everywhere (heroes/). Do not run the apply scripts on it.
If you work from your own source files: pull main first and split this index.html back into them, or your next upload will drop these features.
Quick check on any build, each must print 1:
`for k in "THE CLUB: what" "THEME MUSIC: the Dude" "function fxWipe" "RATINGS ON THE FIELD" "THE OFFSEASON: one" "DRAFT NIGHT: the same" "HEROES: every man" "THE PLAYERS, EVERYWHERE" "part-time spots: on"; do grep -c "$k" index.html; done`
The scripts and sources (club/, music/, fixes/, ratings/, offseason/, heroes/, then fixes/depth.py) are kept for rebuilding on an older copy, in that order.
The notes below are from before the merge.

# Merging this branch

**Status, Dec 23 (after main 27d89ab):** main already has the Club, so skip club/apply.py if the check below finds it.
This branch is main 27d89ab plus two things main does not have yet:

    python3 fixes/confetti.py index.html step1.html   # confetti smears and freezes when the phone turns while the app opens
    python3 music/apply.py    step1.html merged.html  # the theme music

If nothing newer than 27d89ab is on main and you have no unpushed work, this branch's index.html can be used as it is.

# Details: the Club tab and the theme music

Two separate additions live on this branch. Add the Club first, then the music (each script stops if its part is already in):

    python3 club/apply.py  index.html step1.html     # skip if the Club is already in
    python3 music/apply.py step1.html merged.html    # check: grep -c "THEME MUSIC: the Dudefest groove"

**Music:** the original Dudefest groove, `music/dudefest-theme.mp3` (made for Haran's Dude Summer page). It is not on `main` yet.
It adds a Music button on the home screen and in the pause menu, goes silent during plays, and wraps `openPause`.
`musOn()` exists because the home screen draws before the music code has loaded; do not swap it for `MUS.on`.
music.js and THEME_SRC go at the very end of the main script, after the Club.

# The Club tab

The Club tab (stadium levels, field, uniforms, touchdown extras, gate money, stadium cutaways) was built in a separate chat.
It was built on commit 51d969f and first landed as commit d658947, on `main` and on this branch.

## Do not rely on `git merge` alone
d658947 is already in main's history. If a later upload replaced index.html without the Club, `git merge club-tab`
will not bring it back: git thinks it is already merged. Check the file itself.

## Steps
1. Take the newest game (your latest build, with all your own work in it).
2. Check it: `grep -c "THE CLUB: what Dime bucks buy" index.html`
   - `1`: the Club is already in. Keep it, and carry it into your source files.
   - `0`: run `python3 club/apply.py index.html merged.html`, then use merged.html.
3. If apply.py stops with an assertion, it prints the line it could not find. That line changed since 51d969f:
   make the same small edit by hand to the new line (every edit is a `rep(old, new)` in apply.py), then carry on.
4. If you build from source files, split the merged game back into them, or the next build will drop the Club.
   club.js goes at the very end of the main script, after the props and report-card code, because it wraps functions defined there.
   club.css goes just before the "loading: the broadcast's pregame card" styles.
5. Bump the version in index.html (`var B='...'`) and version.txt together, as usual.

## Check after merging
- The Club tab opens and shows all four sections; buying something lowers the cash and survives a reload.
- A home game: stadium shot before the coin toss, tap skips it, touchdown shot after a home score, gate money on the result.
- An away game shows the other team's stadium. A quick game looks the same as before.
- An older save still loads with its cash.

## Functions it wraps
newSeason, loadSeason, saveSeason, seasonFinal, showResult, showPoResult, kitsFor, applyMatchArt, drawFans, SFX.horn,
drawJuiceOverlay, endJuice, penAtSnap, wdNext, simDrive, coinToss, endQuarter, szRender.
If you renamed or replaced any of these, update the wrapper in club.js.

## Feel pass (Dec 27)
Source: `fixes/feel.py` (anchored edits), `fixes/feel.js`, `fixes/feel.css`, `sound/` (crowd audio, built by `crowd.py`). Already applied to index.html; do not run again.
Adds: dive (`dive()`, `P.dv`), flip (`G.flip`, `P.flip`, `flipPlay`; use `runOf(P)` for run direction, never `PLAYS[k].run.side`), drain clock (`drainClock`), new returner steering, field goal chase camera (`kvFollow`), box scores (`g.bx`, `bxHTML`), careers (`S.car`, `crHTML`), unique names (`nmFix`), voiced crowd (`CR`), compact result banner, new report card.

## Ratings +6 and growth (Dec 27)
Source: `fixes/grow.py`, `fixes/grow.js` (already applied). Ratings are stored on the old scale (76 = average starter); always print them with `SV(v)`, never raw. In-season changes live in `S.gr` (id -> points) and are re-applied on load; season-end growth comes from `grYear(S)`.

## Onside kicks (Dec 27)
Source: `fixes/onside.py`, `fixes/onside.js` (already applied). `G.onside` = your call, `P.kick.onside` yours, `P.kick.on` theirs; the scramble is kick state `'onside'` (`onStep`). Odds in `ON_P`.

## Game windows (prime/)
`prime/prime.py page.html` (run once, after fixes/onside.py) adds `prime.js`, `prime.css` and the art in `prime/art`.
- Every game has a slot `g.s`: TH, SE, SL, SN (Dime Time), MN. `pwEnsure(S)` fills in unplayed weeks, old saves too. Night games go to strong teams; `pwFlex` can move a better game to Dime Time from week 7.
- A week plays window by window. `S.pwd={w,d}` lists the windows already played, `pwLeft(S)` the ones to come, `pwWindow(S,s)` plays one. After your game `nextUp()` can return `{kind:'rest'}` until the week is finished; `advance(S)` still finishes everything.
- Markets: `MKW` is the set of teams that just played. Only they move; `mkWeekend` writes the swings.
- Shows: `pwIntro` (before your game), `pwLive` (watch a window), `pwFlexShow`, `pwSched`. `window.PW_OFF=true` turns them off for tests.
- `pwNow()` gives the slot of the game on the field: light (`pwWash`), scoreboard emblem, crowd, 1.5x gate for home night games.

### Pregame at the home team's stadium (prime/home.py, run once after prime.py)
- `pwIntro`, one-game `pwLive` and `pwFlexShow` draw the host's real building through `clDraw` (`PS.home={t,c}`, camera `pwCam`, `pwStadium`). Anything added to the club record or `clStage` shows up there by itself.
- `clStage`/`clDraw` take a window sky (`o.sky`, or the game being played), so cutaways match the time of day.
- Rivals upgrade each offseason: `clGrown(N,S)` sets `N.sl` (levels) and `N.slN` (who just built). `clRival(ab)` reads it. A club the user ran before keeps what they built.
- The old stadium intro before the coin toss is skipped when the pregame show has played (`CL_SEEN`).

## Bottom bar and screen size (fixes/bar.py, run once after prime/home.py)
- Before the snap: play card + flip left of the scoreboard, drain + snap right of it. `--bl` caps the card so nothing goes under the scoreboard.
- `fixes/screen.js`: in the iPhone home-screen app the page can be told the screen is 47pt too short (black strip at the bottom). It uses the real screen size while that is wrong (`html.appfix`, `--app`), and `innerHeight` returns the corrected height.
- `fixes/kickdrain.py` (after bar.py): Drain clock also on punts and field goals. Draining waits at 14 on the play clock until both sides are set, and stops with 3 seconds left in the half or game.

## Moves: free agents and trades during the season (moves/moves.py, run once after fixes/kickdrain.py)
- Tab 'trade' (`tradeTab`): Free agents, Trade, Shop yours, Calls. Salary cap only, never Dime bucks. Trades until week 12 (`TM_DL`), signings until the playoffs; blocked while a game is in progress.
- A roster is 37 seats, ids are "TEAM:JOB". `tmAfter` works out who a team would have, `tmCommit` re-seats both teams, `tmRemap` moves everything filed by id (stats, growth, award odds, bets, feed). If you add new data keyed by player id, add it to `tmRemap`.
- From the first hub visit the league is stored in `S.lg` (also in season one). `S.tm` = market scale, free agents, news, calls, block. `S.pk["BUF:1"]` = who owns a pick; the draft reads it through `ofOn` and `ofPicksOf`.
- `tmWeek` runs after each week: AI signings, new free agents, AI trades, calls to you. `tmShow` is the deal show.

### Calm hub (prime/quiet.py, run once after moves/moves.py)
- The hub's window strip and the "week isn't over" card are off (`pwStrip`, `pwRestCard` and `ACT.pww`/`pwLive` are still in the code, unused). After your game the hub card is already about the next one.
- `lvLand` plays the other windows by itself every ~9 s while you're in the menus (not in a pop-up, a show, a paused game or a match). `lvTrade` nudges prices between results on the Markets tab. Play and Sim finish whatever is left first (`lvDone`).


## The edit (reel/)
After every season game you play, a 9-20 s highlight edit runs by itself (reel/rec.js tape, story.js story picker, edit.js cameras and effects, play.js player and sound; reel/apply.py put them in once, don't rerun on a file that has them). The tape hooks hlRec, seasonTally, wdResolve, applyKick, updHUD; the player hooks seasonFinal, showResult, showPoResult, hlFrame, resize. Tests: set window.PW_OFF to stop it, plus window.ED_ON to allow it.


## Cloud shadows (fixes/cloud.py)
Early-window cloud shadows are placed in field yards (clClouds) and drift on their own, instead of moving with the camera.


## The edit, second cut (reel/v2.py, applied after reel/apply.py)
Edit music ignores the menu Music switch (only Sound mutes it) and is loaded in the 4th quarter; crowd bed is hushed under it. Every play carries a small scoreboard and runs in game order. Only blowout losses and blown leads get the joke edit. reel/*.js are the first cut: index.html is the source of truth.


## Kicks (kicks/apply.py, kicks2.js)
A muffed kick is a loose ball with a pile-up (muStart/muStep, states muff and pile, muZoom camera). Opponent field goals use the kick camera in watched drives (WD.fgv) and stop simmed drives for a few seconds (WD.simfg, tap skips).


## Highlight tape (tape/apply.py, tape.js)
After every season game you play: every score and the biggest moments, both teams, in order. edBuild/edRoll/edTick now live in tape.js; the hype-edit story code and its three tracks are gone and the Dudefest theme plays under it. Tap jumps between plays.


## Share (share/apply.py, share.js)
The highlight tape has a Share button: shBuild picks the plays, shMake draws and encodes 720x1280 H.264 with VideoEncoder, shMp4 writes the file with ready-made AAC music (share/theme.aac), then navigator.share. share-card.jpg is the link preview.


## Share, second cut (share/v2.py, sum.js)
Share now makes one thing: a vertical summary of the whole game (every score by both teams, big moments, running score, quarter table), at most 46 s. shBuild and ECARD.sum are in sum.js.


## Loose-ball fumbles
P.phase can now be 'fum' (fuStart/fuStep/fuEnd, state in P.fum) between 'run' and 'dead'. fumbleP went 10% to 13.4% and the ball carrier's side recovers 25%, so turnovers are as common as before; a recovered fumble ends as type 'tackle' with kept:1. Fumbles now spot the ball where it is recovered, not at the line of scrimmage. hrLine lists the biggest yardage first. Kick returns are filmed only if somebody actually returned it.


## Lighting engine and new tutorial
gfx/gfx.js: WebGL layers (sky, ground, air) at pixel-art size drawn into the 2D canvas from drawField_ (gxSky, gxGround) and before the field text (gxAir); GX.q 2/1/0 steps itself down on slow phones; gxWx is per-game weather, looks only. pwWash and clClouds only run at GX.q 0. Highlight tapes now film in the stadium the game was played in. tutorial/tut.js replaces the TUT_STEPS content: 7 lessons, then a practice menu (steps with x and stop). First tap on New season or Quick game asks new players once (dime.tutAsk). dive() works in the tutorial only while tutDive().


## Screen height locked
fixes/screen2.py replaces fixes/screen.js: in the iPhone home-screen app the page is locked to the real screen size (html.appfix always on, --app constant) instead of switching on and off with what iOS reports, which fed back into itself. Native resize events that change nothing are not passed on. Test: fixes/test_screen.py.


## Step-by-step tutorial
tutorial/tut.js: each lesson has a spelled-out part (steps with drill 'co', lists in CO) where the game waits for one thumb movement at a time, then the normal drill. TUT.quick skips the spelled-out parts. flickOf now remembers where a resting thumb was, so a lob flick no longer drags the aim (applies to real games too).


## Soundtrack
Four tracks (TRK: menu, office, day, tape) and nine short sounds (STG), all in the last section of the script (mx.js in sound/music). musWant() picks the track for the screen, sting(name) plays a short sound. The Dudefest theme is no longer in index.html; the file is kept at sound/music/dudefest-theme.mp3. Shared videos now use SHARE_AAC cut from the highlights track at 156 bpm. Instrument samples: FluidR3 GM, CC BY 3.0, credited in How to play.


## Real crowd
Seven CC0 recordings (sources in sound/CROWD.md, cut by sound/crowd_real.py) replace the synthetic crowd in CR.src. Full roar for touchdowns and field goals, cheer for gains of 8+, groans for incompletions, sacks and turnovers; short gains only lift the murmur. Long runs now get a cheer. A new reaction fades out the previous one. The Game Day track and touchdown sting were re-rendered with the real crowd.


## Steady graphics
gxWatch used to fall back to the pre-WebGL look when frames ran slow, which phones in Low Power Mode (30 fps cap) always triggered on the first live play. Now every quality step keeps the same look at a coarser size, changes only at a huddle, and is undone if it didn't help. A lost WebGL context is rebuilt on a fresh canvas (gxAgain) instead of dropping to the old look for good.


## Showing new owners around
GD holds every card's words, GD_TOUR the order. The tour runs once on a device's first franchise; each offseason step and the playoffs show one card the first time (localStorage dime.gd). The ? in the nav bar reopens the card for the page (ACT.tips). Home screen slots have a trash button (ACT.delslot) that asks first and also clears a game in progress from that slot.


## Throws, defense, tackles, touchdowns
Ball trails and sounds show how good a throw is (b.g, no odds changes). Defense shifts visibly before the snap when you lean on deep, run or short (T.log, adOf, P.adj). Six tackle types move both men along the hit (P.tk, tkTick, tkPose); a sideline shove is out of bounds. Touchdown celebration TDC with a stand behind the end zone, longer for late tying or go-ahead scores, one tap skips. All appended before the second closing script tag.


## Defense adjustments are silent
No arrows, text or playbook notes when the defense adapts (adDraw and AD_TXT removed, keyOn and adaptNote no longer shown). The player reads it from the alignment. Owner's call: announcing it felt like cheating. Behaviour is unchanged.


## Catching and corners
Visual only, sim results identical over 200 games. contactPose rewritten (catchForm: run, high, low, toe, dive; ball flies into the hands via pose.fly, FLY=0.085). Hand points added to the sprite meta. Sprite sheet: look-back heads, tuck, plant, hip-turn frames redrawn in the clean style. Corners: turned() keeps them turned, cbSide offsets the drawing beside the receiver, contestPose for the ball.


## Rejecting calls, scrolling players
Calls can be rejected (ACT.tmNo in the Calls list, Reject on the incoming-call popup, tmDrop); that club stays quiet for three weeks (S.tm.no, tmCold). TG in the trades wiring makes sure a drag in the season menus never counts as a tap, and moves the list itself if the phone doesn't. Each trades list remembers its scroll position (TPOS). Edits are in fixes/calls_scroll.json (old_text, new_text pairs).


## Throw styles, QB legs, juked cover men
Auto arc is gone (saved 'auto' loads as flick). Lesson 5 teaches flick (lob1, loft) then hold (lob2, loft2), then a choice card (pick, tutPick). A step's pm borrows a style without saving it (tutStyle). Frames Qr0-7: cocked arm on running legs, used while aiming and moving. retPursue skips men with stumble>0, who used to keep chasing while drawn on the ground; return yardage unchanged.


## Overtime
Tied after four: otStart sets G.ot={first,done} and G.after='otoss' (otToss). Both teams get the ball, then next score wins (otOver); no try after a winning touchdown (otWalk). 5:00 periods, two timeouts. Regular season can tie, playoffs and quick games roll on (otMust). Their drives defer the final whistle until applyDrive has added the points (OTD). Also: a pick six or safety by your defense as time expires now counts. G.qs has a fifth column for overtime, g.ot marks the result.


## Play stats
Anonymous usage counts live in their own tag, <script id="dimeStats">, built from stats/stats.js by stats/apply.py (see stats/README.md). Keep that tag when merging; it wraps seasonFinal, quickFinal, beginSeason, tutStart and tutEnd from outside, and G.tel marks a game already counted as started.


## READ FIRST: art and sound moved to assets/ (Dec 30, 2026)
index.html went from 20.7 MB to 1.5 MB. Start from this file, never from an older copy or the artifact, or the split is undone. Patches anchored on base64 strings (ATLAS_SRC, TRK, STG, CR.src, LOGOS, HERO_SRC, STANDS_SRC, PW_ART, SHARE_AAC) no longer match: those hold file paths now. shAudio() is async. See load/README.md.
