# Scene-Locked: The Milo Animation Formula

[![Scene-Locked: The Milo Animation Formula](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![Rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/elpablo61/milo-animation-formula-v2/rank.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![Reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/elpablo61/milo-animation-formula-v2/reward.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

A prompt formula for AI animation video of **Milo the Orange Cat and the Rain Lantern** — a template, a verbatim character lock, a sound lock, a concrete tool chain with settings, and a scene-by-scene application across six scenes, from the first rainy street to the lantern's glow.

## The formula

`main.ts` writes the formula to `/output/entry.txt` (1–1000 chars, UTF-8). It carries:

- **Prompt template** — `[LOCK]+[SCENE]+[ACTION]+[CAMERA]+[SOUND]+[GRADE]`
- **Character lock** — one verbatim line describing Milo, pasted into every scene prompt so the same cat, same design and proportions, never drifts between shots
- **Sound lock** — rain, lantern hum, music and voice direction carried scene to scene at fixed levels
- **Scene-by-scene application** — rainy street → puddle → lantern shop → alley → rooftop → lantern glow
- **Workflow** — named tools and exact settings (seeds, ratios, motion values, upscale and grade numbers) a production can follow without guessing
- **Visual lock** — lighting, palette and camera language coherent from first frame to last

## Run it

```sh
node main.ts
```

Writes `entry.txt` to `$MAKEFUN_OUTPUT_DIR` (default `/output`).

## Competition

[Scene-Locked: The Milo Animation Formula](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d) on make.fun.
