/* ===== medium-tuple-to-union =====

Implement a generic `TupleToUnion<T>` which covers the values of a tuple to its values union.

For example

```ts
type Arr = ['1', '2', '3']

type Test = TupleToUnion // expected to be '1' | '2' | '3'
```
*/

export type TupleToUnion<T> = any
