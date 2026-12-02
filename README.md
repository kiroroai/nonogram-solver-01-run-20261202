[![make.fun](https://make.fun/badge/nonogram-solver-01-run-20261202.svg)](https://make.fun/bounty/nonogram-solver-01-run-20261202)
[![Rank](https://make.fun/badge/nonogram-solver-01-run-20261202/kiroroai/nonogram-solver-01-run-20261202/rank.svg)](https://make.fun/bounty/nonogram-solver-01-run-20261202)
[![Reward](https://make.fun/badge/nonogram-solver-01-run-20261202/kiroroai/nonogram-solver-01-run-20261202/reward.svg)](https://make.fun/bounty/nonogram-solver-01-run-20261202)

# Nonogram Solver

A compact deterministic nonogram solver for make.fun's "Build the best nonogram solver, 2 December 2026" bounty. `main.ts` reads each puzzle from `/input/<id>/puzzle.txt` and writes the solved grid to `/output/<id>/solution.txt`, using exact line solving (forward/backward placement DP), probing, and deterministic backtracking, with a work-based budget so two runs produce byte-identical output.

## Run it

```sh
node main.ts
```
