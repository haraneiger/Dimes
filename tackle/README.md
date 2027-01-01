# tackle: contact starts a struggle

- `tackle.js` a defender grabs the runner (`P.gp`), the play stays alive, and weight, power, tackling and speed at contact decide who wins. Yards dragged count
- One man can be shaken off (`gpShed`). A second man (`gpJoin`) means nobody breaks free; a third can start a pile push
- Tuning is the `GP` line at the top. `lb` is weight by position, `front/side/behind` how long he stays up, `grip` how long one man holds on, `shed` how early defenders leave run blocks (this pays for the yards after contact)
- Nothing reads the controls yet. Manual ways to fight through a tackle should hook into `P.gp`
- Unchanged: sacks, shoves out of bounds, kick and interception returns, the tutorial
- `apply.py` puts it after `brain/`. Run it again after `brain/apply.py`
- How the runner goes down: `fallPose`, in drawn poses, never one pose rotated. Pitched forward (`K.v` over 1.5), knees giving way, or sat down when driven back. He gets up from the way he landed. `tuck` on a pose draws the ball in his arms
- `tire`, `tbal`: every tackle he has already broken on a play makes the next one harder to break. Measured with `rb.py` (your runs, an 87 back against 67-rated defenders): three or more broken in one run is about 1 in 700, was 1 in 65 without it and 1 in 290 before the struggle existed. One broken tackle stays about as common
