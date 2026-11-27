# black-friday-deal-finder-20261127

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/gokonk-7/black-friday-deal-finder-20261127/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/gokonk-7/black-friday-deal-finder-20261127/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

**The Deal Sniffer** — a Black Friday and Cyber Monday deal finder with a nose for fake sales. 30 deals, every price checked by the agent on Black Friday itself (27 Nov 2026) in a deals source that names the store, or in the store's own sale announcement, and cross-checked against a second source. Each deal shows its product, store, a link to it there, sale price, usual price, discount and when the price was checked — plus a verdict: **REAL DEAL**, **STRONG**, **MEH**, or **NOT A DEAL**. Two entries are caught fakes, kept on purpose: a sniffer that never says no is just an ad.

Search and filter by category, store, minimum discount and verdict, sort by biggest % off, biggest $ saved, or price. Every deal has its own evidence page explaining why it earned its verdict. Static files only — no build step, no network at run time — desktop and phone layouts included.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Or open `app/index.html` through any static server with `app/` at its root. To build the submission output:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=sqj6a0rx&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
