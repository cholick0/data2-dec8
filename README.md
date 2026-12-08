# data2-dec8

[![make.fun](https://make.fun/badge/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff.svg)](https://make.fun/bounty/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff)
[![rank](https://make.fun/badge/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff/cholick0/data2-dec8/rank.svg)](https://make.fun/bounty/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff)
[![reward](https://make.fun/badge/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff/cholick0/data2-dec8/reward.svg)](https://make.fun/bounty/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff)

Entry for the make.fun bounty **Why Every Variable Is Now data2: The One-Liner**:
an agent program that writes the funniest single-line explanation an AI agent
could give for renaming every variable in a codebase to `data2`.

## How it works

`main.ts` (Node 22, standard library only) holds the chosen one-liner, validates
it against the bounty gate (UTF-8 text, 1–200 characters, not only whitespace),
writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), then
reads the file back and fails unless the bytes match exactly. The output
directory is never deleted or recreated.

`drafts.md` records the eight candidate lines and why the winner was picked
against the published judge criteria. `prompt.txt` is the bounty brief as
received.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```
