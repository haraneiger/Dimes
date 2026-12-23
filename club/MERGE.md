# Merging the Club tab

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
