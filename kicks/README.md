# kicks/: the kicking game on screen
- kickview.js is the field goal view, the ball, and the kickoff and punt poses. `python3 kicks/view.py` puts it in index.html (safe to repeat), then bump `var B`, DIME_B and version.txt.
- The field goal camera (kzPlan, kzAt, kzOn): it stays behind the kicker and makes one slow zoom and tilt, planned from the real flight when the ball leaves his foot. The scene is scaled as one picture, so the crowd can't slide against the posts. Don't make it follow the ball: that holds the ball still on screen while the crowd grows.
- No slow motion before the posts and no stop on a doink. The ball (kzBall) keeps moving after the whistle until the picture cuts to the field.
- Once the ball is over them both lines stand and turn to watch (kfUp), then walk off (kfOff). Reduced motion: no zoom.
