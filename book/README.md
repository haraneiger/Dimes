# The playbook, the buttons before the snap and the pause card
- Only the look. buildCards and openPause in index.html still make the buttons; book.js re-dresses them afterwards and book.css styles them like the scoreboard (board/), whose font it uses.
- Slanted buttons draw their slab in ::before (--s is its colour), so text and touch areas stay square.
- Play lists: `types` (the five kinds of play), `few` (under five plays, big drawings), `list` (three across, drawing on the left). A full group must fit without scrolling at 667x375.
- After editing: `python3 book/apply.py` (after strip/apply.py if you ran that), then bump `var B`, DIME_B and version.txt.
