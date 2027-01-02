# `tsconfig-paths`

- **Installed Version**: `4.2.0` (`package.json` range: `^4.2.0`)
- **Dependency Type**: `devDependency`
- **Description**: Load node modules according to tsconfig paths, in run-time or via API.
- **License**: `MIT`
- **Project Usage**: Not directly imported in `src/` (CLI, config, peer, or unused)

## Package Entrypoints & Exports

- **Main**: `lib/index.js`
- **Types**: `lib/index.d.ts`

## Exported Functions & Hooks

| Subpath | Function / Hook | Arguments & Return Signature | Notes |
| :--- | :--- | :--- | :--- |
| `tsconfig-paths` | `createMatchPath` | `(absoluteBaseUrl: string, paths: { [key: string]: string[]; }, mainFields?: (string \| string[])[] \| undefined, addMatchAll?: boolean \| undefined) => MatchPath` | Creates a function that can resolve paths according to tsconfig paths property. |
| `tsconfig-paths` | `matchFromAbsolutePaths` | `(absolutePathMappings: readonly MappingEntry[], requestedModule: string, readJson?: ReadJsonSync \| undefined, fileExists?: FileExistsSync \| undefined, extensions?: string[] \| undefined, mainFields?: (string \| string[])[] \| undefined) => string \| undefined` | Finds a path from tsconfig that matches a module load request. |
| `tsconfig-paths` | `createMatchPathAsync` | `(absoluteBaseUrl: string, paths: { [key: string]: string[]; }, mainFields?: (string \| string[])[] \| undefined, addMatchAll?: boolean \| undefined) => MatchPathAsync` | See the sync version for docs. |
| `tsconfig-paths` | `matchFromAbsolutePathsAsync` | `(absolutePathMappings: readonly MappingEntry[], requestedModule: string, readJson: ReadJsonAsync \| undefined, fileExists: FileExistsAsync \| undefined, extensions: readonly string[] \| undefined, callback: MatchPathAsyncCallback, mainFields?: (string \| string[])[] \| undefined) => void` | See the sync version for docs. |
| `tsconfig-paths` | `register` | `(params?: RegisterParams \| undefined) => () => void` | Installs a custom module load function that can adhere to paths in tsconfig. Returns a function to undo paths registration. |
| `tsconfig-paths` | `loadConfig` | `(cwd?: string \| undefined) => ConfigLoaderResult` | — |

## Options, Config Variables & Exported Types

| Subpath | Type / Interface | Key Fields / Properties |
| :--- | :--- | :--- |
| `tsconfig-paths` | `MatchPath` | Function that can match a path |
| `tsconfig-paths` | `MatchPathAsync` | Function that can match a path async |
| `tsconfig-paths` | `ConfigLoaderResult` | — |
| `tsconfig-paths` | `ConfigLoaderSuccessResult` | — |
| `tsconfig-paths` | `ConfigLoaderFailResult` | — |
| `tsconfig-paths` | `ReadJsonSync` | A function that json from a file |
| `tsconfig-paths` | `ReadJsonAsync` | — |
| `tsconfig-paths` | `FileExistsSync` | — |
| `tsconfig-paths` | `FileExistsAsync` | — |

## Deprecations & Latest Approach

- No `@deprecated` JSDoc markers were found in the scanned `.d.ts` declarations for this installed version.
