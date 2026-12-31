# Play stats
stats.js is injected by apply.py as <script id="dimeStats">. Edit stats.js, bump the version in index.html, then rerun apply.py.
Events: game_open (a visit: opened, or back after 30+ min; returning, day = days since first visit), play_time (seconds on screen with a touch in the last 2 min, split by mode), game_start, game_finish, season_start, tutorial_start, tutorial_end.
Data goes to PostHog using the project token in KEY. With no token, up to 500 events wait on each phone and go out once one is set. Only runs on haraneiger.github.io.

## Where players came from
Share https://haraneiger.github.io/Dimes/?from=tiktok (or instagram, youtube, reddit, friends). The first tag seen is kept and sent as `source` on every event; no tag is `direct`. Any short tag works, but only those five have a manifest-<tag>.webmanifest that carries the tag into the Home Screen app.

## Short visits (Dec 30)
play_time goes out after 5 s, then 15 s, 15 s, then every 60 s, and by sendBeacon on leaving. game_open has `upright`; play_time has `upright_seconds`. game_ready (art loaded, load_seconds), first_tap (on, after_seconds), game_error (message, where; 3 a visit at most).

## Background opens (Dec 31)
A load with nobody looking is no longer a visit and sends nothing. They're counted on the phone and go out as `background_loads` on the next game_ready. load_seconds counts from when the game was first on screen. Before this, game_ready included those loads.
