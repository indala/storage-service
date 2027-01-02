# `prettier`

- **Installed Version**: `3.10.3` (`package.json` range: `^3.10.3`)
- **Dependency Type**: `devDependency`
- **Description**: Prettier is an opinionated code formatter
- **License**: `MIT`
- **Homepage**: https://prettier.io
- **Project Usage**: Not directly imported in `src/` (CLI, config, peer, or unused)

## Package Entrypoints & Exports

- **Main**: `./index.cjs`
- **CLI Binaries**: `prettier` (`./bin/prettier.cjs`)
- **Export Subpaths**: `prettier`, `prettier/*`, `prettier/standalone`, `prettier/doc`, `prettier/plugins/estree`, `prettier/plugins/babel`, `prettier/plugins/flow`, `prettier/plugins/typescript`, `prettier/plugins/acorn`, `prettier/plugins/meriyah`, `prettier/plugins/angular`, `prettier/plugins/postcss`, `prettier/plugins/graphql`, `prettier/plugins/markdown`, `prettier/plugins/glimmer`, `prettier/plugins/html`, `prettier/plugins/yaml`, `prettier/esm/standalone.mjs`, `prettier/parser-babel`, `prettier/parser-babel.js`

## Exported Functions & Hooks

| Subpath | Function / Hook | Arguments & Return Signature | Notes |
| :--- | :--- | :--- | :--- |
| `prettier` | `format` | `(source: string, options?: Options \| undefined) => Promise<string>` | `format` is used to format text using Prettier. [Options](https://prettier.io/docs/options) may be provided to override the defaults. |
| `prettier` | `check` | `(source: string, options?: Options \| undefined) => Promise<boolean>` | `check` checks to see if the file has been formatted with Prettier given those options and returns a `Boolean`. This is similar to the `--list-different` parameter in the CLI and i |
| `prettier` | `formatWithCursor` | `(source: string, options: CursorOptions) => Promise<CursorResult>` | `formatWithCursor` both formats the code, and translates a cursor position from unformatted code to formatted code. This is useful for editor integrations, to prevent the cursor fr |
| `prettier` | `resolveConfig` | `(fileUrlOrPath: string \| URL, options?: ResolveConfigOptions \| undefined) => Promise<Options \| null>` | `resolveConfig` can be used to resolve configuration for a given source file, passing its path or url as the first argument. The config search will start at the directory of the fi |
| `prettier` | `resolveConfigFile` | `(fileUrlOrPath?: string \| URL \| undefined) => Promise<string \| null>` | `resolveConfigFile` can be used to find the path of the Prettier configuration file, that will be used when resolving the config (i.e. when calling `resolveConfig`). A promise is r |
| `prettier` | `clearConfigCache` | `() => Promise<void>` | As you repeatedly call `resolveConfig`, the file system structure will be cached for performance. This function will clear the cache. Generally this is only needed for editor integ |
| `prettier` | `getFileInfo` | `(file: string \| URL, options?: FileInfoOptions \| undefined) => Promise<FileInfoResult>` | — |
| `prettier` | `getSupportInfo` | `(options?: SupportInfoOptions \| undefined) => Promise<SupportInfo>` | Returns an object representing the parsers, languages and file types Prettier supports for the current version. |
| `prettier/standalone` | `formatWithCursor` | `(source: string, options: CursorOptions) => Promise<CursorResult>` | formatWithCursor both formats the code, and translates a cursor position from unformatted code to formatted code. This is useful for editor integrations, to prevent the cursor from |
| `prettier/standalone` | `format` | `(source: string, options?: Options \| undefined) => Promise<string>` | `format` is used to format text using Prettier. [Options](https://prettier.io/docs/options) may be provided to override the defaults. |
| `prettier/standalone` | `check` | `(source: string, options?: Options \| undefined) => Promise<boolean>` | `check` checks to see if the file has been formatted with Prettier given those options and returns a `Boolean`. This is similar to the `--list-different` parameter in the CLI and i |
| `prettier/standalone` | `getSupportInfo` | `() => Promise<SupportInfo>` | Returns an object representing the parsers, languages and file types Prettier supports for the current version. |
| `prettier/esm/standalone.mjs` | `formatWithCursor` | `(source: string, options: CursorOptions) => Promise<CursorResult>` | formatWithCursor both formats the code, and translates a cursor position from unformatted code to formatted code. This is useful for editor integrations, to prevent the cursor from |
| `prettier/esm/standalone.mjs` | `format` | `(source: string, options?: Options \| undefined) => Promise<string>` | `format` is used to format text using Prettier. [Options](https://prettier.io/docs/options) may be provided to override the defaults. |
| `prettier/esm/standalone.mjs` | `check` | `(source: string, options?: Options \| undefined) => Promise<boolean>` | `check` checks to see if the file has been formatted with Prettier given those options and returns a `Boolean`. This is similar to the `--list-different` parameter in the CLI and i |
| `prettier/esm/standalone.mjs` | `getSupportInfo` | `() => Promise<SupportInfo>` | Returns an object representing the parsers, languages and file types Prettier supports for the current version. |

## Exported Classes & Constructors

| Subpath | Class | Constructor Signature | Key Members | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `prettier` | `AstPath` | `(value: T) => AstPath<T>` | `T`, `key`, `index`, `node`, `parent`, `grandparent`, `isInArray`, `siblings`, `next`, `previous`, `isFirst`, `isLast`, `isRoot`, `root`, `ancestors` | — |

## Exported Variables, Constants & Components

| Subpath | Export Name | Type / Value Shape | Notes |
| :--- | :--- | :--- | :--- |
| `prettier` | `version` | `string` | `version` field in `package.json` |
| `prettier/plugins/estree` | `printers` | `{ estree: Printer; "estree-json": Printer; }` | — |
| `prettier/plugins/babel` | `parsers` | `{ __babel_estree: Parser; __js_expression: Parser; __ts_expression: Parser; __vue_event_binding: ...` | — |
| `prettier/plugins/flow` | `parsers` | `{ flow: Parser; }` | — |
| `prettier/plugins/typescript` | `parsers` | `{ typescript: Parser; }` | — |
| `prettier/plugins/acorn` | `parsers` | `{ acorn: Parser; espree: Parser; }` | — |
| `prettier/plugins/meriyah` | `parsers` | `{ meriyah: Parser; }` | — |
| `prettier/plugins/angular` | `parsers` | `{ __ng_action: Parser; __ng_binding: Parser; __ng_directive: Parser; __ng_interpolation: Parser; }` | — |
| `prettier/plugins/postcss` | `parsers` | `{ css: Parser; less: Parser; scss: Parser; }` | — |
| `prettier/plugins/postcss` | `printers` | `{ postcss: Printer; }` | — |
| `prettier/plugins/graphql` | `parsers` | `{ graphql: Parser; }` | — |
| `prettier/plugins/graphql` | `printers` | `{ graphql: Printer; }` | — |
| `prettier/plugins/markdown` | `parsers` | `{ markdown: Parser; mdx: Parser; remark: Parser; }` | — |
| `prettier/plugins/markdown` | `printers` | `{ mdast: Printer; }` | — |
| `prettier/plugins/glimmer` | `parsers` | `{ glimmer: Parser; }` | — |
| `prettier/plugins/glimmer` | `printers` | `{ glimmer: Printer; }` | — |
| `prettier/plugins/html` | `parsers` | `{ angular: Parser; html: Parser; lwc: Parser; mjml: Parser; vue: Parser; }` | — |
| `prettier/plugins/html` | `printers` | `{ html: Printer; }` | — |
| `prettier/plugins/yaml` | `parsers` | `{ yaml: Parser; }` | — |
| `prettier/plugins/yaml` | `printers` | `{ yaml: Printer; }` | — |
| `prettier/parser-babel` | `parsers` | `{ __babel_estree: Parser; __js_expression: Parser; __ts_expression: Parser; __vue_event_binding: ...` | — |
| `prettier/parser-babel.js` | `parsers` | `{ __babel_estree: Parser; __js_expression: Parser; __ts_expression: Parser; __vue_event_binding: ...` | — |
| `prettier/esm/parser-babel.mjs` | `parsers` | `{ __babel_estree: Parser; __js_expression: Parser; __ts_expression: Parser; __vue_event_binding: ...` | — |
| `prettier/parser-flow` | `parsers` | `{ flow: Parser; }` | — |
| `prettier/parser-flow.js` | `parsers` | `{ flow: Parser; }` | — |
| `prettier/esm/parser-flow.mjs` | `parsers` | `{ flow: Parser; }` | — |
| `prettier/parser-typescript` | `parsers` | `{ typescript: Parser; }` | — |
| `prettier/parser-typescript.js` | `parsers` | `{ typescript: Parser; }` | — |
| `prettier/esm/parser-typescript.mjs` | `parsers` | `{ typescript: Parser; }` | — |
| `prettier/parser-espree` | `parsers` | `{ acorn: Parser; espree: Parser; }` | — |
| `prettier/parser-espree.js` | `parsers` | `{ acorn: Parser; espree: Parser; }` | — |
| `prettier/esm/parser-espree.mjs` | `parsers` | `{ acorn: Parser; espree: Parser; }` | — |
| `prettier/parser-meriyah` | `parsers` | `{ meriyah: Parser; }` | — |
| `prettier/parser-meriyah.js` | `parsers` | `{ meriyah: Parser; }` | — |
| `prettier/esm/parser-meriyah.mjs` | `parsers` | `{ meriyah: Parser; }` | — |
| `prettier/parser-angular` | `parsers` | `{ __ng_action: Parser; __ng_binding: Parser; __ng_directive: Parser; __ng_interpolation: Parser; }` | — |
| `prettier/parser-angular.js` | `parsers` | `{ __ng_action: Parser; __ng_binding: Parser; __ng_directive: Parser; __ng_interpolation: Parser; }` | — |
| `prettier/esm/parser-angular.mjs` | `parsers` | `{ __ng_action: Parser; __ng_binding: Parser; __ng_directive: Parser; __ng_interpolation: Parser; }` | — |
| `prettier/parser-postcss` | `parsers` | `{ css: Parser; less: Parser; scss: Parser; }` | — |
| `prettier/parser-postcss` | `printers` | `{ postcss: Printer; }` | — |
| `prettier/parser-postcss.js` | `parsers` | `{ css: Parser; less: Parser; scss: Parser; }` | — |
| `prettier/parser-postcss.js` | `printers` | `{ postcss: Printer; }` | — |
| `prettier/esm/parser-postcss.mjs` | `parsers` | `{ css: Parser; less: Parser; scss: Parser; }` | — |
| `prettier/esm/parser-postcss.mjs` | `printers` | `{ postcss: Printer; }` | — |
| `prettier/parser-graphql` | `parsers` | `{ graphql: Parser; }` | — |
| `prettier/parser-graphql` | `printers` | `{ graphql: Printer; }` | — |
| `prettier/parser-graphql.js` | `parsers` | `{ graphql: Parser; }` | — |
| `prettier/parser-graphql.js` | `printers` | `{ graphql: Printer; }` | — |
| `prettier/esm/parser-graphql.mjs` | `parsers` | `{ graphql: Parser; }` | — |
| `prettier/esm/parser-graphql.mjs` | `printers` | `{ graphql: Printer; }` | — |

_Showing first 50 of 74 exported variables/components._

## Options, Config Variables & Exported Types

| Subpath | Type / Interface | Key Fields / Properties |
| :--- | :--- | :--- |
| `prettier` | `LiteralUnion` | — |
| `prettier` | `AST` | — |
| `prettier` | `Doc` | — |
| `prettier` | `FastPath` | — |
| `prettier` | `BuiltInParser` | — |
| `prettier` | `BuiltInParserName` | — |
| `prettier` | `BuiltInParsers` | — |
| `prettier` | `Config` | For use in `.prettierrc.js`, `.prettierrc.ts`, `.prettierrc.cjs`, `.prettierrc.cts`, `prettierrc.mjs`, `prettierrc.mts`, `prettier.config.js`, `prettier.config.ts`, `prettier.confi |
| `prettier` | `Options` | — |
| `prettier` | `RequiredOptions` | — |
| `prettier` | `ParserOptions` | — |
| `prettier` | `Plugin` | — |
| `prettier` | `Parser` | — |
| `prettier` | `Printer` | — |
| `prettier` | `CursorOptions` | — |
| `prettier` | `CursorResult` | — |
| `prettier` | `ResolveConfigOptions` | — |
| `prettier` | `SupportLanguage` | — |
| `prettier` | `SupportOptionRange` | — |
| `prettier` | `SupportOptionType` | — |
| `prettier` | `CoreCategoryType` | — |
| `prettier` | `BaseSupportOption` | — |
| `prettier` | `IntSupportOption` | — |
| `prettier` | `IntArraySupportOption` | — |
| `prettier` | `StringSupportOption` | — |
| `prettier` | `StringArraySupportOption` | — |
| `prettier` | `BooleanSupportOption` | — |
| `prettier` | `BooleanArraySupportOption` | — |
| `prettier` | `ChoiceSupportOption` | — |
| `prettier` | `PathSupportOption` | — |
| `prettier` | `PathArraySupportOption` | — |
| `prettier` | `SupportOption` | — |
| `prettier` | `SupportOptions` | — |
| `prettier` | `SupportInfo` | — |
| `prettier` | `FileInfoOptions` | — |
| `prettier` | `FileInfoResult` | — |
| `prettier` | `SupportInfoOptions` | — |

## Deprecations & Latest Approach

The following `@deprecated` symbols/options were detected in the installed declarations:

- **`AstPath.getName`** (`prettier`): Please use `AstPath#key` or `AstPath#index`
- **`AstPath.getValue`** (`prettier`): Please use `AstPath#node` or `AstPath#siblings`
- **`FastPath`** (`prettier`): `FastPath` was renamed to `AstPath`
- **`(declaration)`** (`index.d.ts`): * @deprecated Please use `AstPath#key` or `AstPath#index` */ getName(): PropertyKey \| null;
- **`(declaration)`** (`index.d.ts`): * @deprecated Please use `AstPath#node` or `AstPath#siblings` */ getValue(): T;
- **`(declaration)`** (`index.d.ts`): /** @deprecated `FastPath` was renamed to `AstPath` */ export type FastPath<T = any> = AstPath<T>;
- **`(declaration)`** (`index.d.ts`): * @deprecated use bracketSameLine instead */ jsxBracketSameLine?: boolean;
