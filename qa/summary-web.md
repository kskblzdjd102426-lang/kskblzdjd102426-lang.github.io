# Rayuela Dulce — simulated players (web demo)

> **SIMULATED QA, not human playtests.** Synthetic players call the same `window.__recreo.jump()` as the Space key. Date: 2026-12-17T04:04:14.892Z · game: http://127.0.0.1:4321/rayuela-dulce/ · runs: 40 (8/strategy) · concurrency: 4

| Strategy | Runs | Wins | Win rate | Avg time used | Median time | Avg miguitas | Avg stars | Stars 1/2/3 | Avg jumps | Avg falls | JS errors |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---:|
| collector | 8 | 8 | 100% | 19s | 19s | 9/10 | 2 | 0/8/0 | 18 | 1 | 0 |
| expert_gap | 8 | 8 | 100% | 26s | 26s | 1/10 | 1 | 8/0/0 | 11 | 2 | 0 |
| casual | 8 | 8 | 100% | 35.6s | 37.5s | 3.38/10 | 1 | 8/0/0 | 12.8 | 5.13 | 0 |
| random | 8 | 6 | 75% | 54.1s | 58s | 5.5/10 | 1.38 | 5/3/0 | 16.4 | 10.75 | 0 |
| idle | 8 | 0 | 0% | 60s | 60s | 0/10 | 1 | 8/0/0 | 0 | 18 | 0 |

## Policies
- **collector**: jumps before every gap and near every crumb (optimal bot).
- **expert_gap**: jumps only before gaps; takes crumbs by chance.
- **casual**: 72% chance to jump a gap, 45% chance to chase a crumb; falls trigger the −3 s respawn.
- **random**: jumps when grounded at random every 0.26–0.52 s with 42% chance.
- **idle**: never jumps; runs into gaps, respawns, repeats until 60 s timeout.

Raw data: `qa/results-web.json`, `qa/results-web.csv`. Summary: `qa/summary-web.json`.
