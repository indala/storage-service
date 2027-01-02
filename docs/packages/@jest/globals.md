# `@jest/globals`

- **Installed Version**: `30.5.2` (`package.json` range: `^30.5.2`)
- **Dependency Type**: `dependency`
- **License**: `MIT`
- **Project Usage**: Imported in **16** file(s)

## Package Entrypoints & Exports

- **Main**: `./build/index.js`
- **Types**: `./build/index.d.ts`
- **Export Subpaths**: `@jest/globals`, `@jest/globals/package.json`

## Usage in This Repository

- **Imported Subpaths**: `@jest/globals`
- **Files**:
  - `src/app.controller.spec.ts`
  - `src/auth/api-key.guard.spec.ts`
  - `src/configuration.spec.ts`
  - `src/process/dto/process-metadata.dto.spec.ts`
  - `src/process/dto/process-path-query.dto.spec.ts`
  - `src/process/grobid/grobid.service.spec.ts`
  - `src/process/grobid/pdf-inspector.spec.ts`
  - `src/process/grobid/regex-reference-parser.spec.ts`
  - `src/process/grobid/regex-reference.service.spec.ts`
  - `src/process/grobid/tei-reference-parser.spec.ts`
  - `src/process/jats/jats-validation.service.spec.ts`
  - `src/process/process.controller.spec.ts`
  - `src/process/process.service.spec.ts`
  - `src/storage/dto/storage-path-query.dto.spec.ts`
  - `src/storage/storage.controller.spec.ts`
  - `src/storage/storage.service.spec.ts`

### Imported Symbols Observed

| File | Subpath | Imported Clause |
| :--- | :--- | :--- |
| `src/app.controller.spec.ts` | `@jest/globals` | `{ describe, expect, it, jest }` |
| `src/auth/api-key.guard.spec.ts` | `@jest/globals` | `'reflect-metadata'; import { describe, expect, it }` |
| `src/configuration.spec.ts` | `@jest/globals` | `{ describe, expect, it }` |
| `src/process/dto/process-metadata.dto.spec.ts` | `@jest/globals` | `'reflect-metadata'; import { describe, expect, it }` |
| `src/process/dto/process-path-query.dto.spec.ts` | `@jest/globals` | `{ describe, expect, it }` |
| `src/process/grobid/grobid.service.spec.ts` | `@jest/globals` | `'reflect-metadata'; import { afterEach, beforeEach, describe, expect, it, jest, }` |
| `src/process/grobid/pdf-inspector.spec.ts` | `@jest/globals` | `{ describe, expect, it }` |
| `src/process/grobid/regex-reference-parser.spec.ts` | `@jest/globals` | `{ describe, expect, it }` |
| `src/process/grobid/regex-reference.service.spec.ts` | `@jest/globals` | `{ describe, expect, it }` |
| `src/process/grobid/tei-reference-parser.spec.ts` | `@jest/globals` | `{ describe, expect, it }` |
| `src/process/jats/jats-validation.service.spec.ts` | `@jest/globals` | `{ describe, expect, it, jest }` |
| `src/process/process.controller.spec.ts` | `@jest/globals` | `'reflect-metadata'; import { describe, expect, it, jest }` |
| `src/process/process.service.spec.ts` | `@jest/globals` | `'reflect-metadata'; import { describe, expect, it, jest }` |
| `src/storage/dto/storage-path-query.dto.spec.ts` | `@jest/globals` | `{ describe, expect, it }` |
| `src/storage/storage.controller.spec.ts` | `@jest/globals` | `{ describe, expect, it, jest }` |

## Exported Functions & Hooks

_No standalone TypeScript function exports detected at top-level declaration entrypoints (may be CSS, CLI, `@types/*`, default/namespace export, or CJS-only package)._

## Exported Variables, Constants & Components

| Subpath | Export Name | Type / Value Shape | Notes |
| :--- | :--- | :--- | :--- |
| `@jest/globals` | `expect` | `JestExpect` | — |
| `@jest/globals` | `it` | `Global.GlobalAdditions` | — |
| `@jest/globals` | `test` | `Global.GlobalAdditions` | — |
| `@jest/globals` | `fit` | `Global.GlobalAdditions` | — |
| `@jest/globals` | `xit` | `Global.GlobalAdditions` | — |
| `@jest/globals` | `xtest` | `Global.GlobalAdditions` | — |
| `@jest/globals` | `describe` | `Global.GlobalAdditions` | — |
| `@jest/globals` | `xdescribe` | `Global.GlobalAdditions` | — |
| `@jest/globals` | `fdescribe` | `Global.GlobalAdditions` | — |
| `@jest/globals` | `beforeAll` | `Global.GlobalAdditions` | — |
| `@jest/globals` | `beforeEach` | `Global.GlobalAdditions` | — |
| `@jest/globals` | `afterEach` | `Global.GlobalAdditions` | — |
| `@jest/globals` | `afterAll` | `Global.GlobalAdditions` | — |
| `@jest/globals` | `jest` | `Jest` | — |

## Deprecations & Latest Approach

- No `@deprecated` JSDoc markers were found in the scanned `.d.ts` declarations for this installed version.
