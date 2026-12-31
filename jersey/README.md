# Uniforms
- jersey.js: the block number with its outline, the sleeve bands, the collar, and the club's socks and trouser stripe on a white shirt. Two digits stay a bit over half the chest wide, clear of the collar and the waist. A number mostly hidden by the ball or crossed arms isn't drawn.
- stripes.py marks the sleeve stripes on a player sheet as their own material. If life/ or heroes/ art changes, rebuild it there (life/build.py, then life/heads.py), run life/apply.py, then:
  python3 jersey/stripes.py heroes/heroes.png jersey/heroes.png 28 4 ; python3 jersey/stripes.py life/life.png jersey/life.png 36 8 ; python3 jersey/apply.py
- Colours that would vanish on a white, alternate or black kit are swapped automatically.
- Side-on poses (JR_SIDE) get a narrowed number that turns and leans with the chest; jrSide finds the clearest spot on the shirt by itself. If there's no clear spot, no number.
