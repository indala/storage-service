# `fast-xml-parser`

- **Installed Version**: `5.12.2` (`package.json` range: `^5.12.2`)
- **Dependency Type**: `dependency`
- **Description**: Validate XML, Parse XML, Build XML without C/C++ based libraries
- **License**: `MIT`
- **Project Usage**: Imported in **1** file(s)

## Package Entrypoints & Exports

- **Main**: `./lib/fxp.cjs`
- **Module (ESM)**: `./src/fxp.js`
- **Types**: `./src/fxp.d.ts`
- **CLI Binaries**: `fxparser` (`src/cli/cli.js`)
- **Export Subpaths**: `fast-xml-parser`

## Usage in This Repository

- **Imported Subpaths**: `fast-xml-parser`
- **Files**:
  - `src/process/grobid/tei-reference-parser.ts`

### Imported Symbols Observed

| File | Subpath | Imported Clause |
| :--- | :--- | :--- |
| `src/process/grobid/tei-reference-parser.ts` | `fast-xml-parser` | `{ XMLParser }` |

## Exported Functions & Hooks

_No standalone TypeScript function exports detected at top-level declaration entrypoints (may be CSS, CLI, `@types/*`, default/namespace export, or CJS-only package)._

## Exported Classes & Constructors

| Subpath | Class | Constructor Signature | Key Members | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `fast-xml-parser` | `XMLParser` | `(options?: X2jOptions \| undefined) => XMLParser` | `parse`, `addEntity` | — |
| `fast-xml-parser` | `XMLValidator` | `() => XMLValidator` | — | — |
| `fast-xml-parser` | `XMLBuilder` | `(options?: XmlBuilderOptions \| undefined) => XMLBuilder` | `build` | **DEPRECATED**: Use npm package 'fast-xml-builder' instead |
| `fast-xml-parser` | `Expression` | `(pattern: string, options?: ExpressionOptions \| undefined) => Expression` | `pattern`, `separator`, `segments`, `length`, `hasDeepWildcard`, `hasAttributeCondition`, `hasPositionSelector`, `toString` | Expression - Parses and stores a tag pattern expression. Patterns are parsed once and stored in an optimized structure for fast matching. |

## Options, Config Variables & Exported Types

| Subpath | Type / Interface | Key Fields / Properties |
| :--- | :--- | :--- |
| `fast-xml-parser` | `XMLMetaData` | This object is available on nodes via the symbol {@link XMLParser.getMetaDataSymbol} when {@link X2jOptions.captureMetaData} is true. |
| `fast-xml-parser` | `XmlBuilderOptions` | — |
| `fast-xml-parser` | `X2jOptions` | — |
| `fast-xml-parser` | `ESchema` | — |
| `fast-xml-parser` | `ValidationError` | — |
| `fast-xml-parser` | `strnumOptions` | — |
| `fast-xml-parser` | `validationOptions` | — |
| `fast-xml-parser` | `ProcessEntitiesOptions` | — |
| `fast-xml-parser` | `ReadonlyMatcher` | — |
| `fast-xml-parser` | `MatcherView` | A lightweight, live read-only view of a Matcher instance. Returned by `Matcher.readOnly()`. The same instance is reused across every callback invocation — no allocation overhead pe |
| `fast-xml-parser` | `JPathOrMatcher` | ******************************************************************** END of path-expression-matcher relevant typings *************************************************************** |
| `fast-xml-parser` | `JPathOrExpression` | — |
| `fast-xml-parser` | `EntityDecoderOptions` | — |

## Deprecations & Latest Approach

The following `@deprecated` symbols/options were detected in the installed declarations:

- **`XMLParser.addEntity`** (`fast-xml-parser`): Use `entityDecoder` instead
- **`XMLBuilder`** (`fast-xml-parser`): Use npm package 'fast-xml-builder' instead
- **`ReadonlyMatcher`** (`fast-xml-parser`): Use {@link MatcherView} instead. Alias kept for backward compatibility.
- **`(declaration)`** (`lib/fxp.d.cts`): * @deprecated Use {@link MatcherView} instead. * Alias kept for backward compatibility. */
- **`(declaration)`** (`lib/fxp.d.cts`): * @deprecated Use `entityDecoder` instead */ htmlEntities?: boolean;
- **`(declaration)`** (`lib/fxp.d.cts`): * @deprecated Use `entityDecoder` instead */ addEntity(entityIdentifier: string, entityValue: string): void;
- **`(declaration)`** (`lib/fxp.d.cts`): * @deprecated Use npm package 'fast-xml-builder' instead */ declare class XMLBuilder {
- **`(declaration)`** (`src/fxp.d.ts`): * @deprecated The `validationOptions` parameter is deprecated. * Use the `fast-xml-validator` package instead for XML validation. * @see https://www.npmjs.com/package/fast-xml-validator
- **`(declaration)`** (`src/fxp.d.ts`): * @deprecated Use fast-xml-validator instead * @see https://www.npmjs.com/package/fast-xml-validator */
- **`(declaration)`** (`src/fxp.d.ts`): * @deprecated Use npm package 'fast-xml-builder' instead */ export class XMLBuilder {
