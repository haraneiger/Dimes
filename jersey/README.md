# Uniforms
- emblems.py: each club's symbol as an 11 by 11 drawing with up to three colours. jersey.js: puts it on the chest, and the club's trim on the sleeves and collar.
- stripes.py marks the sleeve stripes on a player sheet as their own material. If life/ or heroes/ art changes, rebuild it there, run life/apply.py, then:
  python3 jersey/stripes.py heroes/heroes.png jersey/heroes.png 28 4 ; python3 jersey/stripes.py life/life.png jersey/life.png 36 8 ; python3 jersey/apply.py
- Colours that would vanish on a white, alternate or black kit are swapped automatically.
