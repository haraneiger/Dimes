# The top strip
- strip.js / strip.css: the plate in the top left and the sound and pause buttons. Same font, corners and team colours as the scoreboard (board/).
- One fact at a time, between plays only; it slides away at the snap. Season games: player lines, then finals from around the league and each game's best player. On the other team's drives it carries the call. On field goals it names the kicker and the distance, with the wind under it.
- The old #stats, #dbgBtn and #helpBtn are still in the page, hidden. Coverage numbers and How to play are in the pause menu.
- After editing: `python3 strip/apply.py` (after board/apply.py if you ran that), then bump `var B`, DIME_B and version.txt.
