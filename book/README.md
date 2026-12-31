# The playbook, the buttons before the snap and the pause card
- Only the look. buildCards and openPause in index.html still make the buttons; book.js re-dresses them afterwards and book.css styles them like the scoreboard (board/), whose font it uses.
- Buttons draw their slab in ::before (--s is its colour), so text and touch areas stay square.
- The playbook is a strip along the bottom; the field, huddle and crowd stay visible above it (bcShot is wrapped here for the camera). One row up to five plays, two rows for more. `Sub` on a card means other men run on.
- Replay behind the playbook: rbStart/rbDraw. After a gain of 15+, a broken-ankles gain or a sack; five a game at most, never within three plays of the last. Filmed by edShoot from the tape (tape/). Picking a play, or a tap on it, ends it. Off for reduced motion.
- After editing: `python3 book/apply.py` (after strip/apply.py if you ran that), then bump `var B`, DIME_B and version.txt.
