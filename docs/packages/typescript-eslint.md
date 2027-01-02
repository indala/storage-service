# `typescript-eslint`

- **Installed Version**: `8.77.0` (`package.json` range: `^8.77.0`)
- **Dependency Type**: `devDependency`
- **Description**: Tooling which enables you to use TypeScript with ESLint
- **License**: `MIT`
- **Homepage**: https://typescript-eslint.io/packages/typescript-eslint/
- **Project Usage**: Imported in **1** file(s)

## Package Entrypoints & Exports

- **Types**: `./dist/index.d.ts`
- **Export Subpaths**: `typescript-eslint`, `typescript-eslint/package.json`
- **Peer Dependencies**: `eslint@^8.57.0 || ^9.0.0 || ^10.0.0`, `typescript@>=4.8.4 <6.1.0`

## Usage in This Repository

- **Imported Subpaths**: `typescript-eslint`
- **Files**:
  - `eslint.config.mjs`

### Imported Symbols Observed

| File | Subpath | Imported Clause |
| :--- | :--- | :--- |
| `eslint.config.mjs` | `typescript-eslint` | `tseslint` |

## Exported Functions & Hooks

| Subpath | Function / Hook | Arguments & Return Signature | Notes |
| :--- | :--- | :--- | :--- |
| `typescript-eslint` | `config` | `(...configs: InfiniteDepthConfigWithExtends[]) => TSESLint.FlatConfig.ConfigArray` | **DEPRECATED**: ESLint core now provides this functionality via `defineConfig()`, which we now recommend instead. See {@link https://typescript-eslint.io/packages/typescript-eslint/#config-deprecated}. |

## Exported Variables, Constants & Components

| Subpath | Export Name | Type / Value Shape | Notes |
| :--- | :--- | :--- | :--- |
| `typescript-eslint` | `parser` | `CompatibleParser` | — |
| `typescript-eslint` | `plugin` | `CompatiblePlugin` | — |
| `typescript-eslint` | `configs` | `{ all: CompatibleConfigArray; base: CompatibleConfig; disableTypeChecked: CompatibleConfig; eslin...` | — |
| `typescript-eslint` | `default` | `TypeScriptESLint` | — |
| `typescript-eslint` | `extensions` | `Extensions` | File extensions for JS- and TS-based files, provided to facilitate programmatic construction of globs used in configs. |
| `typescript-eslint` | `globs` | `{ js: string; ts: string; jsts: string; tsDeclaration: string; }` | Globs for JS- and TS-based files supported by typescript-eslint, in order to simplify typical configurations. |

## Options, Config Variables & Exported Types

| Subpath | Type / Interface | Key Fields / Properties |
| :--- | :--- | :--- |
| `typescript-eslint` | `Config` | — |
| `typescript-eslint` | `ConfigWithExtends` | — |
| `typescript-eslint` | `InfiniteDepthConfigWithExtends` | — |
| `typescript-eslint` | `ConfigArray` | — |
| `typescript-eslint` | `CompatibleConfig` | — |
| `typescript-eslint` | `CompatibleConfigArray` | — |
| `typescript-eslint` | `CompatibleParser` | — |
| `typescript-eslint` | `CompatiblePlugin` | — |

## Deprecations & Latest Approach

The following `@deprecated` symbols/options were detected in the installed declarations:

- **`config`** (`typescript-eslint`): ESLint core now provides this functionality via `defineConfig()`, which we now recommend instead. See {@link https://typescript-eslint.io/packages/typescript-eslint/#config-deprecated}.
