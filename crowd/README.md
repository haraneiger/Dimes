# Whose crowd is it, and sound on their drives
- Every cheer or groan is turned into what this stadium would do (HC in crowd.js). `hcMine()` says whose building it is; a quick game counts as yours.
- `hcWant()` is the crowd under the play: a hush for the home offense, louder with every down against the visitors (loudest on 3rd and 4th).
- Their plays get a whistle, a hit and a reaction (`wdResolve` is wrapped). The recordings are the ones already in assets/.
- After editing: `python3 crowd/apply.py`, then `python3 breaks/apply.py`. Both come after tackle.
