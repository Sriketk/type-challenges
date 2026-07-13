/* ===== medium-last =====

> TypeScript 4.0 is recommended in this challenge

Implement a generic `Last<T>` that takes an Array `T` and returns its last element.

For example

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type tail1 = Last // expected to be 'c'
type tail2 = Last // expected to be 1
```
*/

export type Last<T extends any[]> = any
