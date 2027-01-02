# `xmllint-wasm`

- **Installed Version**: `5.3.0` (`package.json` range: `5.3.0`)
- **Dependency Type**: `dependency`
- **Description**: Fork of https://www.npmjs.com/package/xmllint with some updates
- **License**: `MIT`
- **Project Usage**: Imported in **1** file(s)

## Package Entrypoints & Exports

- **Main**: `index-node.js`
- **Peer Dependencies**: `@types/node@>=16`

## Usage in This Repository

- **Imported Subpaths**: `xmllint-wasm`
- **Files**:
  - `src/process/jats/jats-validation.service.ts`

### Imported Symbols Observed

| File | Subpath | Imported Clause |
| :--- | :--- | :--- |
| `src/process/jats/jats-validation.service.ts` | `xmllint-wasm` | `{ validateXML }` |

## Exported Functions & Hooks

| Subpath | Function / Hook | Arguments & Return Signature | Notes |
| :--- | :--- | :--- | :--- |
| `xmllint-wasm` | `validateXML` | `(options: XMLLintOptions) => Promise<XMLValidationResult>` | — |

## Exported Variables, Constants & Components

| Subpath | Export Name | Type / Value Shape | Notes |
| :--- | :--- | :--- | :--- |
| `xmllint-wasm` | `memoryPages` | `MemoryPagesConstant` | — |

## Options, Config Variables & Exported Types

| Subpath | Type / Interface | Key Fields / Properties |
| :--- | :--- | :--- |
| `xmllint-wasm` | `XMLString` | — |
| `xmllint-wasm` | `XMLFileInfo` | — |
| `xmllint-wasm` | `XMLInput` | — |
| `xmllint-wasm` | `Schema` | — |
| `xmllint-wasm` | `Normalization` | — |
| `xmllint-wasm` | `XMLLintOptionsBase` | — |
| `xmllint-wasm` | `XMLLintOptions` | — |
| `xmllint-wasm` | `XMLValidationError` | — |
| `xmllint-wasm` | `XMLValidationResult` | — |
| `xmllint-wasm` | `MemoryPagesConstant` | — |

## Deprecations & Latest Approach

- No `@deprecated` JSDoc markers were found in the scanned `.d.ts` declarations for this installed version.
