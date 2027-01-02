# `@pdf-lib/fontkit`

- **Installed Version**: `1.1.1` (`package.json` range: `^1.1.1`)
- **Dependency Type**: `dependency`
- **Description**: An advanced font engine for Node and the browser
- **License**: `MIT`
- **Homepage**: https://github.com/Hopding/fontkit
- **Project Usage**: Imported in **1** file(s)

## Package Entrypoints & Exports

- **Main**: `dist/fontkit.umd.js`
- **Module (ESM)**: `dist/fontkit.es.js`
- **Types**: `fontkit.d.ts`

## Usage in This Repository

- **Imported Subpaths**: `@pdf-lib/fontkit`
- **Files**:
  - `src/process/process.service.ts`

### Imported Symbols Observed

| File | Subpath | Imported Clause |
| :--- | :--- | :--- |
| `src/process/process.service.ts` | `@pdf-lib/fontkit` | `fontkit` |

## Exported Functions & Hooks

| Subpath | Function / Hook | Arguments & Return Signature | Notes |
| :--- | :--- | :--- | :--- |
| `@pdf-lib/fontkit` | `create` | `(buffer: Uint8Array<ArrayBufferLike>, postscriptName?: string \| undefined) => Font` | — |

## Options, Config Variables & Exported Types

| Subpath | Type / Interface | Key Fields / Properties |
| :--- | :--- | :--- |
| `@pdf-lib/fontkit` | `BoundingBox` | Represents a glyph bounding box |
| `@pdf-lib/fontkit` | `Path` | Path objects are returned by glyphs and represent the actual vector outlines for each glyph in the font. Paths can be converted to SVG path data strings, or to functions that can b |
| `@pdf-lib/fontkit` | `Glyph` | Glyph objects represent a glyph in the font. They have various properties for accessing metrics and the actual vector path the glyph represents, and methods for rendering the glyph |
| `@pdf-lib/fontkit` | `GlyphPosition` | Represents positioning information for a glyph in a GlyphRun. |
| `@pdf-lib/fontkit` | `GlyphRun` | Represents a run of Glyph and GlyphPosition objects. Returned by the Font.layout method. |
| `@pdf-lib/fontkit` | `SubsetStream` | — |
| `@pdf-lib/fontkit` | `Subset` | — |
| `@pdf-lib/fontkit` | `OpenTypeFeatures` | A map of OpenType features as described in OpenType's spec: https://docs.microsoft.com/en-gb/typography/opentype/spec/featurelist. |
| `@pdf-lib/fontkit` | `AATFeatures` | A map of Apple Advanced Typography (AAT) as decribed by Apple’s TrueType Reference manual: https://developer.apple.com/fonts/TrueType-Reference-Manual/RM06/Chap6AATIntro.html |
| `@pdf-lib/fontkit` | `TypeFeatures` | The features is an object mapping OpenType features to a boolean enabling or disabling each. If this is an AAT font, the OpenType feature tags are mapped to AAT features. |
| `@pdf-lib/fontkit` | `Font` | There are several different types of font objects that are returned by fontkit depending on the font format. They all inherit from the TTFFont class and have the same public API. |

## Deprecations & Latest Approach

- No `@deprecated` JSDoc markers were found in the scanned `.d.ts` declarations for this installed version.
