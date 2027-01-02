# `glob`

- **Installed Version**: `15.0.16` (`package.json` range: `^15.0.16`)
- **Dependency Type**: `dependency`
- **Description**: the correct fast glob implementation in JavaScript
- **License**: `BlueOak-1.0.0`
- **Project Usage**: Not directly imported in `src/` (CLI, config, peer, or unused)

## Package Entrypoints & Exports

- **Main**: `./dist/commonjs/index.min.js`
- **Module (ESM)**: `./dist/esm/index.min.js`
- **Types**: `./dist/commonjs/index.d.ts`
- **Export Subpaths**: `glob/package.json`, `glob/raw`, `glob`

## Exported Functions & Hooks

| Subpath | Function / Hook | Arguments & Return Signature | Notes |
| :--- | :--- | :--- | :--- |
| `glob` | `globSync` | `(pattern: string \| string[], options: GlobOptionsWithFileTypesFalse) => string[]` | Synchronous form of {@link glob} |
| `glob` | `globIterateSync` | `(pattern: string \| string[], options?: GlobOptionsWithFileTypesUnset \| undefined) => IterableIterator<string>` | Return a sync iterator for walking glob pattern matches. |
| `glob` | `globIterate` | `(pattern: string \| string[], options?: GlobOptionsWithFileTypesUnset \| undefined) => AsyncIterableIterator<string>` | Return an async iterator for walking glob pattern matches. |
| `glob` | `escape` | `(pattern: string, options?: GlobOptions \| undefined) => string` | Escape all magic characters in a glob pattern, so that it will only ever match literal strings. Braces are escaped as well, because glob expands `{a,b}` brace sets by default, so a |
| `glob` | `hasMagic` | `(pattern: string \| string[], options?: GlobOptions \| undefined) => boolean` | Return true if the patterns provided contain any magic glob characters, given the options provided. Brace expansion is not considered "magic" unless the `magicalBraces` option is s |
| `glob` | `iterateSync` | `(pattern: string \| string[], options?: GlobOptionsWithFileTypesUnset \| undefined) => IterableIterator<string>` | — |
| `glob` | `iterate` | `(pattern: string \| string[], options?: GlobOptionsWithFileTypesUnset \| undefined) => AsyncIterableIterator<string>` | — |
| `glob` | `sync` | `(pattern: string \| string[], options: GlobOptionsWithFileTypesFalse) => string[]` | — |
| `glob` | `glob` | `(pattern: string \| string[], options?: GlobOptionsWithFileTypesUnset \| undefined) => Promise<string[]>` | — |
| `glob/raw` | `globSync` | `(pattern: string \| string[], options: GlobOptionsWithFileTypesFalse) => string[]` | Synchronous form of {@link glob} |
| `glob/raw` | `globIterateSync` | `(pattern: string \| string[], options?: GlobOptionsWithFileTypesUnset \| undefined) => IterableIterator<string>` | Return a sync iterator for walking glob pattern matches. |
| `glob/raw` | `globIterate` | `(pattern: string \| string[], options?: GlobOptionsWithFileTypesUnset \| undefined) => AsyncIterableIterator<string>` | Return an async iterator for walking glob pattern matches. |
| `glob/raw` | `escape` | `(pattern: string, options?: GlobOptions \| undefined) => string` | Escape all magic characters in a glob pattern, so that it will only ever match literal strings. Braces are escaped as well, because glob expands `{a,b}` brace sets by default, so a |
| `glob/raw` | `hasMagic` | `(pattern: string \| string[], options?: GlobOptions \| undefined) => boolean` | Return true if the patterns provided contain any magic glob characters, given the options provided. Brace expansion is not considered "magic" unless the `magicalBraces` option is s |
| `glob/raw` | `iterateSync` | `(pattern: string \| string[], options?: GlobOptionsWithFileTypesUnset \| undefined) => IterableIterator<string>` | — |
| `glob/raw` | `iterate` | `(pattern: string \| string[], options?: GlobOptionsWithFileTypesUnset \| undefined) => AsyncIterableIterator<string>` | — |
| `glob/raw` | `sync` | `(pattern: string \| string[], options: GlobOptionsWithFileTypesFalse) => string[]` | — |
| `glob/raw` | `glob` | `(pattern: string \| string[], options?: GlobOptionsWithFileTypesUnset \| undefined) => Promise<string[]>` | — |

## Exported Classes & Constructors

| Subpath | Class | Constructor Signature | Key Members | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `glob` | `Glob` | `(pattern: string \| string[], opts: Opts) => Glob<Opts>` | `Opts`, `absolute`, `cwd`, `root`, `dot`, `dotRelative`, `follow`, `ignore`, `magicalBraces`, `mark`, `matchBase`, `maxDepth`, `nobrace`, `nocase`, `nodir` | An object that can perform glob pattern traversals. |
| `glob` | `Ignore` | `(ignored: string[], __1: GlobWalkerOpts, cwd?: any) => Ignore` | `relative`, `relativeChildren`, `absolute`, `absoluteChildren`, `platform`, `mmopts`, `slashRoot`, `hasDirOnly`, `add`, `ignored`, `ignoredPath`, `childrenIgnored` | Class used to process ignored patterns |
| `glob/raw` | `Glob` | `(pattern: string \| string[], opts: Opts) => Glob<Opts>` | `Opts`, `absolute`, `cwd`, `root`, `dot`, `dotRelative`, `follow`, `ignore`, `magicalBraces`, `mark`, `matchBase`, `maxDepth`, `nobrace`, `nocase`, `nodir` | An object that can perform glob pattern traversals. |
| `glob/raw` | `Ignore` | `(ignored: string[], __1: GlobWalkerOpts, cwd?: any) => Ignore` | `relative`, `relativeChildren`, `absolute`, `absoluteChildren`, `platform`, `mmopts`, `slashRoot`, `hasDirOnly`, `add`, `ignored`, `ignoredPath`, `childrenIgnored` | Class used to process ignored patterns |

## Options, Config Variables & Exported Types

| Subpath | Type / Interface | Key Fields / Properties |
| :--- | :--- | :--- |
| `glob` | `GlobOptions` | A `GlobOptions` object may be provided to any of the exported methods, and must be provided to the `Glob` constructor. All options are optional, boolean, and false by default, unle |
| `glob` | `GlobOptionsWithFileTypesFalse` | — |
| `glob` | `GlobOptionsWithFileTypesTrue` | — |
| `glob` | `GlobOptionsWithFileTypesUnset` | — |
| `glob` | `IgnoreLike` | — |
| `glob/raw` | `GlobOptions` | A `GlobOptions` object may be provided to any of the exported methods, and must be provided to the `Glob` constructor. All options are optional, boolean, and false by default, unle |
| `glob/raw` | `GlobOptionsWithFileTypesFalse` | — |
| `glob/raw` | `GlobOptionsWithFileTypesTrue` | — |
| `glob/raw` | `GlobOptionsWithFileTypesUnset` | — |
| `glob/raw` | `IgnoreLike` | — |

## Deprecations & Latest Approach

- No `@deprecated` JSDoc markers were found in the scanned `.d.ts` declarations for this installed version.
