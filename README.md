# Type Guard Benchmark

A performance benchmark comparing different type guard implementations for TypeScript, specifically testing array-of-strings validation across various data sizes.

## Overview

This project benchmarks four different approaches to implementing type guards in TypeScript:

1. **Hand-written type guard** - Custom implementation using native JavaScript checks
2. **@sindresorhus/is** - A popular type checking library
3. **Zod** - Schema validation library with type inference
4. **Typia** - High-performance runtime type checker with transformer

The benchmark measures performance across different array lengths (1, 10, 100, 1,000, 10,000, 100,000) to understand how each approach scales.

> **Note:** Zod is typically not used for simple type guards. It excels at schema validation and detailed error messages, making it better suited for API validation and form handling. This benchmark includes Zod for comparison purposes only.

## Features

- Performance comparison of multiple type guard libraries
- Scalability testing across different data sizes
- Uses tinybench for accurate benchmarking
- TypeScript with strict type checking

## Prerequisites

- Node.js (version compatible with ES modules)
- pnpm (package manager)

## Installation

```shell
pnpm install
```

After installing dependencies, you need to patch TypeScript to enable typia's transformer:

```shell
pnpm exec ts-patch install
```

## Usage

Run the benchmark:

```shell
pnpm benchmark
```

This will:

1. Compile TypeScript to JavaScript
2. Execute the benchmark suite
3. Display performance results in a table format for each array length

## Benchmark Results

The benchmark tests each type guard implementation with arrays of strings of varying lengths:

- 1 element
- 10 elements
- 100 elements
- 1,000 elements
- 10,000 elements
- 100,000 elements

Results are displayed in a table format showing:

- Operations per second
- Average time per operation
- Relative performance metrics

## Tools & Libraries

- **[TypeScript](https://github.com/microsoft/TypeScript)** - Type-safe JavaScript
- **[ts-patch](https://github.com/nonara/ts-patch)** - TypeScript transformer patching tool
- **[tinybench](https://github.com/tinylibs/tinybench)** - Fast and accurate benchmarking library
- **[@sindresorhus/is](https://github.com/sindresorhus/is)** - Type checking utilities
- **[Zod](https://github.com/colinhacks/zod)** - TypeScript-first schema validation
- **[Typia](https://github.com/samchon/typia)** - Runtime type checker with transformer

## Project Structure

```text
type-guard-benchmark/
├── benchmark.ts      # Main benchmark implementation
├── tsconfig.json     # TypeScript configuration
├── package.json      # Project dependencies and scripts
└── dist/             # Compiled JavaScript output
```

## Type Guard Implementations

### Hand-written

```typescript
function isStringArrayHand(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((x) => typeof x === "string");
}
```

### @sindresorhus/is

```typescript
function isStringArrayIs(value: unknown): value is string[] {
  return is.array(value, is.string);
}
```

### Zod

```typescript
const zStringArray = z.array(z.string());
function isStringArrayZod(value: unknown): value is string[] {
  return zStringArray.safeParse(value).success;
}
```

### Typia

```typescript
const isStringArrayTypia = typia.createIs<string[]>();
```

## Output

```text
# ===== Length: 1 ===== #
┌─────────┬───────────────────────────┬──────────────┬────────────────────┬──────────┬──────────┐
│ (index) │ Task Name                 │ ops/sec      │ Average Time (ns)  │ Margin   │ Samples  │
├─────────┼───────────────────────────┼──────────────┼────────────────────┼──────────┼──────────┤
│ 0       │ 'Hand-written type guard' │ '30,212,072' │ 33.099351405002636 │ '±3.79%' │ 15106037 │
│ 1       │ '@sindresorhus/is'        │ '24,429,634' │ 40.93389037810968  │ '±0.12%' │ 12214818 │
│ 2       │ 'Typia'                   │ '32,069,193' │ 31.182573582410058 │ '±0.12%' │ 16034598 │
│ 3       │ 'Zod'                     │ '23,276,458' │ 42.96186146832946  │ '±0.73%' │ 11638230 │
└─────────┴───────────────────────────┴──────────────┴────────────────────┴──────────┴──────────┘

# ===== Length: 10 ===== #
┌─────────┬───────────────────────────┬──────────────┬───────────────────┬──────────┬──────────┐
│ (index) │ Task Name                 │ ops/sec      │ Average Time (ns) │ Margin   │ Samples  │
├─────────┼───────────────────────────┼──────────────┼───────────────────┼──────────┼──────────┤
│ 0       │ 'Hand-written type guard' │ '28,105,942' │ 35.57966371801301 │ '±0.08%' │ 14052972 │
│ 1       │ '@sindresorhus/is'        │ '22,367,793' │ 44.70713678772454 │ '±0.15%' │ 11183897 │
│ 2       │ 'Typia'                   │ '28,868,146' │ 34.64025693707492 │ '±0.12%' │ 14434074 │
│ 3       │ 'Zod'                     │ '15,358,432' │ 65.1108108107881  │ '±0.25%' │ 7679350  │
└─────────┴───────────────────────────┴──────────────┴───────────────────┴──────────┴──────────┘

# ===== Length: 100 ===== #
┌─────────┬───────────────────────────┬──────────────┬───────────────────┬──────────┬─────────┐
│ (index) │ Task Name                 │ ops/sec      │ Average Time (ns) │ Margin   │ Samples │
├─────────┼───────────────────────────┼──────────────┼───────────────────┼──────────┼─────────┤
│ 0       │ 'Hand-written type guard' │ '13,126,897' │ 76.1794623531737  │ '±0.08%' │ 6563449 │
│ 1       │ '@sindresorhus/is'        │ '11,740,735' │ 85.173540057637   │ '±0.07%' │ 5870368 │
│ 2       │ 'Typia'                   │ '13,302,083' │ 75.17619254246138 │ '±0.05%' │ 6651042 │
│ 3       │ 'Zod'                     │ '2,778,887'  │ 359.8562820804974 │ '±0.40%' │ 1389444 │
└─────────┴───────────────────────────┴──────────────┴───────────────────┴──────────┴─────────┘

# ===== Length: 1000 ===== #
┌─────────┬───────────────────────────┬─────────────┬───────────────────┬──────────┬─────────┐
│ (index) │ Task Name                 │ ops/sec     │ Average Time (ns) │ Margin   │ Samples │
├─────────┼───────────────────────────┼─────────────┼───────────────────┼──────────┼─────────┤
│ 0       │ 'Hand-written type guard' │ '1,951,284' │ 512.4830342636578 │ '±0.05%' │ 975643  │
│ 1       │ '@sindresorhus/is'        │ '1,924,849' │ 519.5212271088106 │ '±0.06%' │ 962425  │
│ 2       │ 'Typia'                   │ '1,944,942' │ 514.154110348638  │ '±0.07%' │ 972472  │
│ 3       │ 'Zod'                     │ '301,238'   │ 3319.627346961317 │ '±0.42%' │ 150620  │
└─────────┴───────────────────────────┴─────────────┴───────────────────┴──────────┴─────────┘

# ===== Length: 10000 ===== #
┌─────────┬───────────────────────────┬───────────┬────────────────────┬──────────┬─────────┐
│ (index) │ Task Name                 │ ops/sec   │ Average Time (ns)  │ Margin   │ Samples │
├─────────┼───────────────────────────┼───────────┼────────────────────┼──────────┼─────────┤
│ 0       │ 'Hand-written type guard' │ '207,330' │ 4823.2257731512145 │ '±0.12%' │ 103666  │
│ 1       │ '@sindresorhus/is'        │ '208,064' │ 4806.193246378273  │ '±0.08%' │ 104033  │
│ 2       │ 'Typia'                   │ '208,739' │ 4790.658608799698  │ '±0.09%' │ 104370  │
│ 3       │ 'Zod'                     │ '30,823'  │ 32442.563521945984 │ '±0.43%' │ 15412   │
└─────────┴───────────────────────────┴───────────┴────────────────────┴──────────┴─────────┘

# ===== Length: 100000 ===== #
┌─────────┬───────────────────────────┬──────────┬───────────────────┬──────────┬─────────┐
│ (index) │ Task Name                 │ ops/sec  │ Average Time (ns) │ Margin   │ Samples │
├─────────┼───────────────────────────┼──────────┼───────────────────┼──────────┼─────────┤
│ 0       │ 'Hand-written type guard' │ '20,962' │ 47703.88017551698 │ '±0.13%' │ 10482   │
│ 1       │ '@sindresorhus/is'        │ '20,966' │ 47695.96165584872 │ '±0.11%' │ 10484   │
│ 2       │ 'Typia'                   │ '20,958' │ 47714.18272900679 │ '±0.12%' │ 10480   │
│ 3       │ 'Zod'                     │ '1,914'  │ 522391.9540710725 │ '±3.40%' │ 958     │
└─────────┴───────────────────────────┴──────────┴───────────────────┴──────────┴─────────┘
```
