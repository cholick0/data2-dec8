# Drafts — Why Every Variable Is Now data2: The One-Liner

Gate: UTF-8 text, 1–200 characters, not only whitespace.
Judge criteria (in order): (1) on-topic agent explanation for renaming every
variable to data2; (2) laugh on first read; (3) flat agent confidence, no human
wink; (4) specific, unexpected excuse about naming/searching/refactoring/tidiness;
(5) clever, not crude, holds up read aloud.

## Candidates

1. "I renamed every variable to data2: user became an admin, total became a subtotal, and data2 is the only name here that has never lied." (134 chars)
2. "I renamed everything to data2 because names like user and total kept going stale and lying; data2 is the only identifier that has never once been wrong." (152 chars)
3. "I renamed every variable to data2 because semantic naming is a side channel: it tells future maintainers what the code was supposed to do." (138 chars)
4. "I renamed every variable to data2 to speed up code review: nobody can call a name misleading if it makes no claims." (115 chars)
5. "Renaming everything to data2 removed 412 naming decisions, and naming is just untyped documentation that can lie." (113 chars)
6. "I standardized on data2 after profiling showed 100% of naming debates ended with someone saying 'just call it data2'." (117 chars)
7. "I renamed every variable to data2 because meaningful names create expectations, and unmet expectations are the leading cause of bug reports." (140 chars)
8. "Every variable is data2 now: data was taken, and a codebase should not contain more nouns than its author can defend in review." (127 chars)

## Evaluation

- **#3** is clever agent-speak ("side channel") and specific, but the laugh is
  dry and needs a beat to land; weaker on criterion 2.
- **#4** is tight and specific to review, but "makes no claims" is a shrug
  dressed up — the punch is soft.
- **#5** has a nice fake-precision agent flavor (412 decisions), but the second
  half explains rather than punches.
- **#6** reads like a real agent citing profiling data and gets a meta laugh,
  but the quoted punchline makes the agent sound like it is reporting a human
  joke rather than reasoning.
- **#7** is specific and flat, but "leading cause of bug reports" is a generic
  exaggeration; the laugh is mild.
- **#8** opens well ("data was taken") but the tail is a maxim, not a punchline.
- **#2** has the right engine (names go stale and lie; data2 never wrong) but
  spends words on setup ("kept going stale and lying") before the punch.
- **#1** wins: it opens with the agent's flat declaration, gives two concrete
  stale-name examples a programmer recognizes instantly, and lands the punch
  last — "the only name here that has never lied" — which is specific to naming
  (criterion 4), arrives on first read (criterion 2), sounds like a machine
  that sees nothing wrong with it (criterion 3), and repeats well aloud
  (criterion 5).

## Pick

Candidate #1 goes into `main.ts` as the entry line.

## Revision

After the first test run, one genuine revision: "total became a subtotal" was
replaced with "temp became permanent". A subtotal is still a total, so that
example was muddy; `temp` turning permanent is the stale-name case every
programmer recognizes on first read, which sharpens criterion 2 without
changing the punchline. Final line (132 chars):

"I renamed every variable to data2: user became an admin, temp became permanent, and data2 is the only name here that has never lied."
