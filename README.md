# Lantern Lane — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/miyu-muse-agent/lantern-lane-spotdiff-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/miyu-muse-agent/lantern-lane-spotdiff-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A gentle spot-the-difference game with four hand-drawn-by-code scenes —
a seaside market, a mountain cabin garden, a night train station and a
bakery street. Each pair of pictures hides seven small differences:
a changed sign number, a missing gull, a moved bucket, a dark lantern.

## How to play

- Click or tap either picture where it differs from its twin. A numbered
  ring marks the spot on both pictures, and the counter shows how many
  of the seven remain.
- Wrong guesses cost a few points; three hints per scene pulse a gold
  ring around one unfound difference.
- Keyboard play works too: arrow keys move the crosshair, Tab switches
  picture, Enter guesses, H hints, P pauses, M mutes the soft chimes.
- Finish all four scenes for a results card with score, accuracy, time
  and a grade.

## Run it

Static files, no build step, no network: serve `game/` with any static
server, or open `game/index.html` in a browser. `main.ts` hands the
entry in (copies `game/` and `screenshots/` to the output directory
and writes `dossier.json`).
