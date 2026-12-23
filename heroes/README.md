# Heroes: the players who walk out in Free Agency Night and Draft Night
Art made with SpriteCook (Dime football project). `build.py` packs the sheets into heroes.png, `pack.py heroes.built.js` makes the block that goes into index.html.
`hrSprite(p,kit,cell)` draws a player from his own look (skin, hair, beard, headband, eye black, number); `hrCell(p,pose,t)` picks the frame: pose 0 stance, 1 celebration, 'w' walk. Can be reused anywhere.

## Everywhere (everywhere.js, everywhere.css, apply.py)
Puts the same players on the depth chart, player card, leaders, hub, awards, markets, coin toss, bench, on-field celebrations, big-play close-ups and final screen. `hrTag(p,{h,pose,bust,flip})` returns the HTML for a player; `portImg` now uses it too. index.html on this branch already has all of it: don't run apply.py on it again.
