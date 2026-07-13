// Solve here. Export(s) are consumed by tests.ts.
export type IntersectParameters<
    l extends readonly unknown[],
    r extends readonly unknown[],
> = l & r
