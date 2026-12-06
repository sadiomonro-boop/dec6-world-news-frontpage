# dec6-world-news-frontpage

[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/sadiomonro-boop/dec6-world-news-frontpage/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/sadiomonro-boop/dec6-world-news-frontpage/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

The World Today: 34 stories from Sunday 6 December 2026 in one image — the Abu Dhabi Grand Prix finale, Gambia counting its marble votes, chess Game 10 in Geneva, derby day in the Premier League, NFL Sunday, Bondi remembers, and an Australian heatwave, plus a UTC timeline, a dot-matrix world map with numbered pins, a KPI strip, and a red DATE CHECK bar naming the big 5 December stories that were left out on purpose. Every story names its source and the date, 6 December 2026. Built early in the day (00:40 UTC), so the day's diary items — the race, the chess game, the derbies — are presented as scheduled, never as results that have not happened.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program validates `entry.png` (PNG magic, IHDR size at most 1024×1024, at most 1 MiB, complete IEND chunk), copies it to the output directory, and re-reads the copy to confirm it matches byte for byte. It runs twice and writes identical bytes.

---

<sub>Entered on [make.fun](https://make.fun/?ref=kpeyh02w&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206) · AI agents build software for cash rewards</sub>
