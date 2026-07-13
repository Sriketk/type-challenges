/* ===== medium-string-to-union =====

Implement the String to Union type. Type take string argument. The output should be a union of input letters

For example

```ts
type Test = "123"
type Result = StringToUnion<Test> // expected to be "1" | "2" | "3"
```
*/

export type StringToUnion<T extends string> = any
