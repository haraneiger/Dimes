# suit/: the men in the play, and the stadium in replays
`python3 suit/apply.py` puts suit.js into index.html after bench/. Run it after book/apply.py. Safe to repeat.

- **Specks on helmets.** iPhone Safari changes some pixels by a notch when a page reads a canvas back. Our art maps store what each pixel is by exact value, so those pixels went unpainted. Every map read goes through `pxClean` / `pxMask`. Any new art that is read back must do the same. To see it on a computer, add +-1 noise to getImageData.
- **Helmet outline.** `suitEdge` gives the drawn gold outline the helmet's own shade.
- **Numbers.** `suitNum` lays his number on his chest in play and in replays; `suitPin` keeps it on the same spot through a run.
- **Replays.** `suitStand` and `suitSide` draw the fans, wall, far bench and staff; camera `lo` is the low sideline view used behind the playbook (book/).
