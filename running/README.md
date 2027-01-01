# running/: back and front views for men running on and off the field
`python3 running/apply.py` after bench/ (and after kicks/view.py). Adds running.js and one hook in drawSpriteAt. Safe to repeat.
- Built in the browser from the kicking art, no new pictures (`ruStep`): the arms and shirt are k2, the legs are the standing legs of k0 foreshortened one at a time, the face mask is from d1. Eight drawings a stride. The kicker's own running legs (k1, k2) swing out sideways and looked wrong as a run.
- Only for men running on or off between plays (`ruTrip`): a substitute coming on, a replaced man going off. Haran did not like it during live plays, so those stay side-on. `RU.on=false` turns it off.
- On a steep diagonal he stays side-on (across has to be 0.8 of along to start, 0.6 to stop, held at least 0.18 s).
- Highlight replays still use the side view: the tape stores atlas frames.

## Receivers turn to the ball
`rtFace` picks which way a receiver faces for the whole throw: toward the ball, except when he runs upfield under a deep ball (over the shoulder catch, kept).
The running catch (`Ho*`, `Vo*`) is drawn with the helmet turned back. When he already faces the ball, `rtDraw` draws that helmet the other way round so he looks at his hands.
Before: on crossing routes about half of catches faced away from the passer. After: none in the measured sample.
