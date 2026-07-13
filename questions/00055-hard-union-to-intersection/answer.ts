/* ===== hard-union-to-intersection =====

Implement the advanced util type `UnionToIntersection<U>`

For example

```ts
type I = UnionToIntersection<'foo' | 42 | true> // expected to be 'foo' & 42 & true
```
*/

export type UnionToIntersection<U> = any
