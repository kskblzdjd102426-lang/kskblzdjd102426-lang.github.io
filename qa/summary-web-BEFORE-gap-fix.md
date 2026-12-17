# Rayuela Dulce — simulated players (web demo)

> **SIMULATED QA, not human playtests.** Synthetic players call the same `window.__recreo.jump()` as the Space key. Date: 2026-12-17T03:57:47.237Z · game: http://127.0.0.1:4321/rayuela-dulce/ · runs: 40 (8/strategy) · concurrency: 4

| Strategy | Runs | Wins | Win rate | Avg time used | Median time | Avg miguitas | Avg stars | Stars 1/2/3 | Avg jumps | Avg falls | JS errors |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---:|
| collector | 8 | 8 | 100% | 16s | 16s | 9/10 | 2 | 0/8/0 | 17 | 0 | 0 |
| expert_gap | 8 | 8 | 100% | 19s | 19s | 1/10 | 1 | 8/0/0 | 9 | 0 | 0 |
| casual | 8 | 8 | 100% | 16.9s | 17.5s | 5.88/10 | 1.63 | 3/5/0 | 11.3 | 0 | 0 |
| random | 8 | 8 | 100% | 15.8s | 16s | 7.63/10 | 1.88 | 1/7/0 | 12.3 | 0 | 0 |
| idle | 8 | 8 | 100% | 19s | 19s | 0/10 | 1 | 8/0/0 | 0 | 0 | 0 |

## Policies
- **collector**: jumps before every gap and near every crumb (optimal bot).
- **expert_gap**: jumps only before gaps; takes crumbs by chance.
- **casual**: 72% chance to jump a gap, 45% chance to chase a crumb; falls trigger the −3 s respawn.
- **random**: jumps when grounded at random every 0.26–0.52 s with 42% chance.
- **idle**: never jumps; runs into gaps, respawns, repeats until 60 s timeout.

Raw data: `qa/results-web.json`, `qa/results-web.csv`. Summary: `qa/summary-web.json`.
