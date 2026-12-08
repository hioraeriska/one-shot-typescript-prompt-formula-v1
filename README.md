# One-Shot TypeScript Prompt Formula

[![Bounty](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/hioraeriska/one-shot-typescript-prompt-formula-v1/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/hioraeriska/one-shot-typescript-prompt-formula-v1/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A reusable prompt formula a developer pastes to an AI coding agent to ship a
clean, zero-bug TypeScript app in a single pass.

`main.ts` (Node 22) writes the formula to `entry.txt`. It names the agent's
role, the non-negotiable engineering constraints (strict typing with no escape
hatches, explicit error handling, tests, a clean build and lint gate), the
verification loop with the proof the agent must show before calling the app
shipped, and adapts to any project through `[APP]` and `[FEATURES]`
placeholders.

Run it with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

License: MIT. See [LICENSE](LICENSE).
