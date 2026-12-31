# Playoff race, and one Club tab
Edit `menus.js` / `menus.css`, then `python3 menus/apply.py`. Never edit the copy inside index.html.
- **Playoff race**: a page in League between Standings and Stats (tab id `race`), regular season only. Left: the seven seeds today. Right: the next seven, games behind the last spot, this week's game. "Out" means the team can't reach the 7th seed's current wins.
- **Club**: Markets left the bar and is the second page of Club (`club`, `markets`). Both start with the same money strip.
- It wraps `clubTab`, `marketsTab`, `playoffsTab` and `ACT.tab`, and edits `NAV_GROUPS`, so it has to load after the Club, the trades and the guide (it has its own script tag near the end).
