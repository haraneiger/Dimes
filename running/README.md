# running/: back and front views for men running across the field
`python3 running/apply.py` after bench/ (and after kicks/view.py). Adds running.js and one hook in drawSpriteAt. Safe to repeat.
- Built from the kicking art, no new pictures: the back is k1/k2 and their mirrors, the front is the same body with the face mask from d1. Four drawings a stride, no number. Upfield and downfield stay side-on.
- He changes view when he moves more across than along (1.3 to start, 0.95 to stop, held at least 0.18 s), so he doesn't flicker on a diagonal. Only for running, jogging and walking drawings; `RU.on=false` turns it off.
- Highlight replays still use the side view: the tape stores atlas frames.

## Receivers turn to the ball
`rtFace` picks which way a receiver faces for the whole throw: toward the ball, except when he runs upfield under a deep ball (over the shoulder catch, kept).
The running catch (`Ho*`, `Vo*`) is drawn with the helmet turned back. When he already faces the ball, `rtDraw` draws that helmet the other way round so he looks at his hands.
Before: on crossing routes about half of catches faced away from the passer. After: none in the measured sample.
