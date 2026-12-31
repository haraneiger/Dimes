# tackle: contact starts a struggle

- `tackle.js` a defender grabs the runner (`P.gp`), the play stays alive, and weight, power, tackling and speed at contact decide who wins. Yards dragged count
- One man can be shaken off (`gpShed`). A second man (`gpJoin`) means nobody breaks free; a third can start a pile push
- Tuning is the `GP` line at the top. `lb` is weight by position, `front/side/behind` how long he stays up, `grip` how long one man holds on, `shed` how early defenders leave run blocks (this pays for the yards after contact)
- Nothing reads the controls yet. Manual ways to fight through a tackle should hook into `P.gp`
- Unchanged: sacks, shoves out of bounds, kick and interception returns, the tutorial
- `apply.py` puts it after `brain/`. Run it again after `brain/apply.py`
