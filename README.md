# type-challenges — solve

190 TypeScript type challenges. Each `questions/<name>/` has:

- `README.md` — the problem
- `play.ts` — solve here. Self-contained: your answer + tests + inlined utils.

## How to solve

1. Open `questions/<name>/play.ts`
2. Edit the top block (the `type Foo<...> = any` line)
3. Squiggles on the `Expect<...>` lines vanish when your type is right

Red squiggle = wrong/unsolved. Clean = solved.

## Check everything at once

```sh
tsc   # strict, noEmit — errors = unsolved challenges
```

Start: `questions/00003-medium-omit/play.ts`
