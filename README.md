# type-challenges — solve

190 TypeScript type challenges. Each `questions/<name>/` has:

- `README.md` — the problem
- `answer.ts` — you solve here; `export`s your type
- `tests.ts` — imports your answer + shared `utils.ts`, runs the assertions

Shared `utils.ts` at repo root holds `Equal`, `Expect`, etc. Every `tests.ts`
imports from it — real modules, real imports.

## How to solve

1. Open `questions/<name>/answer.ts` and `tests.ts` side by side
2. Edit `answer.ts` (the `export type Foo<...> = any` line)
3. Errors on the `Expect<...>` lines **in `tests.ts`** vanish when your type is right

Red squiggle in `tests.ts` = wrong/unsolved. Clean = solved.
(Errors show in `tests.ts`, not `answer.ts` — keep both open.)

## Check everything at once

```sh
tsc   # strict, noEmit — errors = unsolved challenges
```

Start: `questions/00004-easy-pick/answer.ts`
