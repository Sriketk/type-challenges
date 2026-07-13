/* ===== medium-number-range =====

Sometimes we want to limit the range of numbers...
For examples.
```ts
type result = NumberRange<2 , 9> //  | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 
```
*/

export type NumberRange<L, H> = any
