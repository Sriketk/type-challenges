/* ===== easy-first =====

Implement a generic `First<T>` that takes an Array `T` and returns its first element's type.

For example:

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type head1 = First // expected to be 'a'
type head2 = First // expected to be 3
```
*/

export type First<T extends any[]> = any
