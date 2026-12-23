# Heroes: the players who walk out in Free Agency Night and Draft Night
Art made with SpriteCook (Dime football project). `build.py` packs the sheets into heroes.png, `pack.py heroes.built.js` makes the block that goes into index.html.
`hrSprite(p,kit,cell)` draws a player from his own look (skin, hair, beard, headband, eye black, number); `hrCell(p,pose,t)` picks the frame: pose 0 stance, 1 celebration, 'w' walk. Can be reused anywhere.
