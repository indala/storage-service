# `pdf-lib`

- **Installed Version**: `1.17.1` (`package.json` range: `^1.17.1`)
- **Dependency Type**: `dependency`
- **Description**: Create and modify PDF files with JavaScript
- **License**: `MIT`
- **Homepage**: https://pdf-lib.js.org
- **Project Usage**: Imported in **6** file(s)

## Package Entrypoints & Exports

- **Main**: `cjs/index.js`
- **Module (ESM)**: `es/index.js`
- **Types**: `cjs/index.d.ts`

## Usage in This Repository

- **Imported Subpaths**: `pdf-lib`
- **Files**:
  - `src/process/grobid/grobid.service.spec.ts`
  - `src/process/grobid/pdf-inspector.spec.ts`
  - `src/process/grobid/pdf-inspector.ts`
  - `src/process/grobid/regex-reference.service.spec.ts`
  - `src/process/process.service.spec.ts`
  - `src/process/process.service.ts`

### Imported Symbols Observed

| File | Subpath | Imported Clause |
| :--- | :--- | :--- |
| `src/process/grobid/grobid.service.spec.ts` | `pdf-lib` | `{ PDFDocument, StandardFonts }` |
| `src/process/grobid/pdf-inspector.spec.ts` | `pdf-lib` | `{ PDFDocument, StandardFonts }` |
| `src/process/grobid/pdf-inspector.ts` | `pdf-lib` | `{ PDFDocument, PDFDict, PDFName, PDFRawStream, PDFStream, }` |
| `src/process/grobid/regex-reference.service.spec.ts` | `pdf-lib` | `{ PDFDocument, StandardFonts }` |
| `src/process/process.service.spec.ts` | `pdf-lib` | `{ PDFDocument }` |
| `src/process/process.service.ts` | `pdf-lib` | `{ PDFDocument, rgb, StandardFonts, PDFName, PDFArray, PDFString, }` |
| `src/process/process.service.ts` | `pdf-lib` | `{ PDFPage, PDFFont, PDFImage }` |

## Exported Functions & Hooks

| Subpath | Function / Hook | Arguments & Return Signature | Notes |
| :--- | :--- | :--- | :--- |
| `pdf-lib` | `normalizeAppearance` | `(appearance: T \| AppearanceMapping<T>) => AppearanceMapping<T>` | ******************* Appearance Provider Functions ************************* |
| `pdf-lib` | `defaultCheckBoxAppearanceProvider` | `(checkBox: PDFCheckBox, widget: PDFWidgetAnnotation) => AppearanceOrMapping<{ on: PDFOperator[]; off: PDFOperator[]; }>` | — |
| `pdf-lib` | `defaultRadioGroupAppearanceProvider` | `(radioGroup: PDFRadioGroup, widget: PDFWidgetAnnotation) => AppearanceOrMapping<{ on: PDFOperator[]; off: PDFOperator[]; }>` | — |
| `pdf-lib` | `defaultButtonAppearanceProvider` | `(button: PDFButton, widget: PDFWidgetAnnotation, font: PDFFont) => AppearanceOrMapping<PDFOperator[]>` | — |
| `pdf-lib` | `defaultTextFieldAppearanceProvider` | `(textField: PDFTextField, widget: PDFWidgetAnnotation, font: PDFFont) => AppearanceOrMapping<PDFOperator[]>` | — |
| `pdf-lib` | `defaultDropdownAppearanceProvider` | `(dropdown: PDFDropdown, widget: PDFWidgetAnnotation, font: PDFFont) => AppearanceOrMapping<PDFOperator[]>` | — |
| `pdf-lib` | `defaultOptionListAppearanceProvider` | `(optionList: PDFOptionList, widget: PDFWidgetAnnotation, font: PDFFont) => AppearanceOrMapping<PDFOperator[]>` | — |
| `pdf-lib` | `layoutMultilineText` | `(text: string, __1: LayoutTextOptions) => MultilineTextLayout` | — |
| `pdf-lib` | `layoutCombedText` | `(text: string, __1: LayoutCombedTextOptions) => CombedTextLayout` | — |
| `pdf-lib` | `layoutSinglelineText` | `(text: string, __1: LayoutSinglelineTextOptions) => SinglelineTextLayout` | — |
| `pdf-lib` | `grayscale` | `(gray: number) => Grayscale` | — |
| `pdf-lib` | `rgb` | `(red: number, green: number, blue: number) => RGB` | — |
| `pdf-lib` | `cmyk` | `(cyan: number, magenta: number, yellow: number, key: number) => CMYK` | — |
| `pdf-lib` | `setFillingColor` | `(color: Color) => PDFOperator` | — |
| `pdf-lib` | `setStrokingColor` | `(color: Color) => PDFOperator` | — |
| `pdf-lib` | `componentsToColor` | `(comps?: number[] \| undefined, scale?: number \| undefined) => Grayscale \| RGB \| CMYK \| undefined` | — |
| `pdf-lib` | `colorToComponents` | `(color: Color) => number[]` | — |
| `pdf-lib` | `asPDFName` | `(name: string \| PDFName) => PDFName` | — |
| `pdf-lib` | `asPDFNumber` | `(num: number \| PDFNumber) => PDFNumber` | — |
| `pdf-lib` | `asNumber` | `(num: number \| PDFNumber) => number` | — |
| `pdf-lib` | `drawText` | `(line: PDFHexString, options: DrawTextOptions) => PDFOperator[]` | — |
| `pdf-lib` | `drawLinesOfText` | `(lines: PDFHexString[], options: DrawLinesOfTextOptions) => PDFOperator[]` | — |
| `pdf-lib` | `drawImage` | `(name: string \| PDFName, options: { x: number \| PDFNumber; y: number \| PDFNumber; width: number \| PDFNumber; height: numb...) => PDFOperator[]` | — |
| `pdf-lib` | `drawPage` | `(name: string \| PDFName, options: { x: number \| PDFNumber; y: number \| PDFNumber; xScale: number \| PDFNumber; yScale: num...) => PDFOperator[]` | — |
| `pdf-lib` | `drawLine` | `(options: { start: { x: number \| PDFNumber; y: number \| PDFNumber; }; end: { x: number \| PDFNumbe...) => PDFOperator[]` | — |
| `pdf-lib` | `drawRectangle` | `(options: { x: number \| PDFNumber; y: number \| PDFNumber; width: number \| PDFNumber; height: numb...) => PDFOperator[]` | — |
| `pdf-lib` | `drawEllipsePath` | `(config: { x: number \| PDFNumber; y: number \| PDFNumber; xScale: number \| PDFNumber; yScale: num...) => PDFOperator[]` | **DEPRECATED**: Marked @deprecated in declaration. |
| `pdf-lib` | `drawEllipse` | `(options: { x: number \| PDFNumber; y: number \| PDFNumber; xScale: number \| PDFNumber; yScale: num...) => PDFOperator[]` | — |
| `pdf-lib` | `drawSvgPath` | `(path: string, options: { x: number \| PDFNumber; y: number \| PDFNumber; rotate?: Rotation \| undefined; scale: n...) => PDFOperator[]` | — |
| `pdf-lib` | `drawCheckMark` | `(options: { x: number \| PDFNumber; y: number \| PDFNumber; size: number \| PDFNumber; thickness: nu...) => PDFOperator[]` | — |
| `pdf-lib` | `rotateInPlace` | `(options: { width: number \| PDFNumber; height: number \| PDFNumber; rotation: 0 \| 90 \| 180 \| 270; }) => PDFOperator[]` | — |
| `pdf-lib` | `drawCheckBox` | `(options: { x: number \| PDFNumber; y: number \| PDFNumber; width: number \| PDFNumber; height: numb...) => PDFOperator[]` | — |
| `pdf-lib` | `drawRadioButton` | `(options: { x: number \| PDFNumber; y: number \| PDFNumber; width: number \| PDFNumber; height: numb...) => PDFOperator[]` | — |
| `pdf-lib` | `drawButton` | `(options: { x: number \| PDFNumber; y: number \| PDFNumber; width: number \| PDFNumber; height: numb...) => PDFOperator[]` | — |
| `pdf-lib` | `drawTextLines` | `(lines: { encoded: PDFHexString; x: number; y: number; }[], options: DrawTextLinesOptions) => PDFOperator[]` | — |
| `pdf-lib` | `drawTextField` | `(options: { x: number \| PDFNumber; y: number \| PDFNumber; width: number \| PDFNumber; height: numb...) => PDFOperator[]` | — |
| `pdf-lib` | `drawOptionList` | `(options: { x: number \| PDFNumber; y: number \| PDFNumber; width: number \| PDFNumber; height: numb...) => PDFOperator[]` | — |
| `pdf-lib` | `clip` | `() => PDFOperator` | — |
| `pdf-lib` | `clipEvenOdd` | `() => PDFOperator` | — |
| `pdf-lib` | `concatTransformationMatrix` | `(a: number \| PDFNumber, b: number \| PDFNumber, c: number \| PDFNumber, d: number \| PDFNumber, e: number \| PDFNumber, f: number \| PDFNumber) => PDFOperator` | — |
| `pdf-lib` | `translate` | `(xPos: number \| PDFNumber, yPos: number \| PDFNumber) => PDFOperator` | — |
| `pdf-lib` | `scale` | `(xPos: number \| PDFNumber, yPos: number \| PDFNumber) => PDFOperator` | — |
| `pdf-lib` | `rotateRadians` | `(angle: number \| PDFNumber) => PDFOperator` | — |
| `pdf-lib` | `rotateDegrees` | `(angle: number \| PDFNumber) => PDFOperator` | — |
| `pdf-lib` | `skewRadians` | `(xSkewAngle: number \| PDFNumber, ySkewAngle: number \| PDFNumber) => PDFOperator` | — |
| `pdf-lib` | `skewDegrees` | `(xSkewAngle: number \| PDFNumber, ySkewAngle: number \| PDFNumber) => PDFOperator` | — |
| `pdf-lib` | `setDashPattern` | `(dashArray: (number \| PDFNumber)[], dashPhase: number \| PDFNumber) => PDFOperator` | — |
| `pdf-lib` | `restoreDashPattern` | `() => PDFOperator` | — |
| `pdf-lib` | `setLineCap` | `(style: LineCapStyle) => PDFOperator` | — |
| `pdf-lib` | `setLineJoin` | `(style: LineJoinStyle) => PDFOperator` | — |
| `pdf-lib` | `setGraphicsState` | `(state: string \| PDFName) => PDFOperator` | — |
| `pdf-lib` | `pushGraphicsState` | `() => PDFOperator` | — |
| `pdf-lib` | `popGraphicsState` | `() => PDFOperator` | — |
| `pdf-lib` | `setLineWidth` | `(width: number \| PDFNumber) => PDFOperator` | — |
| `pdf-lib` | `appendBezierCurve` | `(x1: number \| PDFNumber, y1: number \| PDFNumber, x2: number \| PDFNumber, y2: number \| PDFNumber, x3: number \| PDFNumber, y3: number \| PDFNumber) => PDFOperator` | — |
| `pdf-lib` | `appendQuadraticCurve` | `(x1: number \| PDFNumber, y1: number \| PDFNumber, x2: number \| PDFNumber, y2: number \| PDFNumber) => PDFOperator` | — |
| `pdf-lib` | `closePath` | `() => PDFOperator` | — |
| `pdf-lib` | `moveTo` | `(xPos: number \| PDFNumber, yPos: number \| PDFNumber) => PDFOperator` | — |
| `pdf-lib` | `lineTo` | `(xPos: number \| PDFNumber, yPos: number \| PDFNumber) => PDFOperator` | — |
| `pdf-lib` | `rectangle` | `(xPos: number \| PDFNumber, yPos: number \| PDFNumber, width: number \| PDFNumber, height: number \| PDFNumber) => PDFOperator` | — |

_Showing first 60 of 170 exported functions._

## Exported Classes & Constructors

| Subpath | Class | Constructor Signature | Key Members | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `pdf-lib` | `PDFDocument` | `() => PDFDocument` | `context`, `catalog`, `isEncrypted`, `defaultWordBreaks`, `fontkit`, `pageCount`, `pageCache`, `pageMap`, `formCache`, `fonts`, `images`, `embeddedPages`, `embeddedFiles`, `javaScripts`, `registerFontkit` | Represents a PDF document. |
| `pdf-lib` | `PDFFont` | `() => PDFFont` | `ref`, `doc`, `name`, `modified`, `embedder`, `encodeText`, `widthOfTextAtSize`, `heightAtSize`, `sizeAtHeight`, `getCharacterSet`, `embed` | Represents a font that has been embedded in a [[PDFDocument]]. |
| `pdf-lib` | `PDFImage` | `() => PDFImage` | `ref`, `doc`, `width`, `height`, `embedder`, `embedTask`, `scale`, `scaleToFit`, `size`, `embed` | Represents an image that has been embedded in a [[PDFDocument]]. |
| `pdf-lib` | `PDFPage` | `() => PDFPage` | `node`, `ref`, `doc`, `fontKey`, `font`, `fontSize`, `fontColor`, `lineHeight`, `x`, `y`, `contentStream`, `contentStreamRef`, `setRotation`, `getRotation`, `setSize` | Represents a single page of a [[PDFDocument]]. |
| `pdf-lib` | `PDFEmbeddedPage` | `() => PDFEmbeddedPage` | `ref`, `doc`, `width`, `height`, `alreadyEmbedded`, `embedder`, `scale`, `size`, `embed` | Represents a PDF page that has been embedded in a [[PDFDocument]]. |
| `pdf-lib` | `PDFJavaScript` | `() => PDFJavaScript` | `ref`, `doc`, `alreadyEmbedded`, `embedder`, `embed` | Represents JavaScript that has been embedded in a [[PDFDocument]]. |
| `pdf-lib` | `PDFButton` | `() => PDFButton` | `acroField`, `setImage`, `setFontSize`, `addToPage`, `needsAppearancesUpdate`, `defaultUpdateAppearances`, `updateAppearances`, `updateWidgetAppearance` | Represents a button field of a [[PDFForm]]. [[PDFButton]] fields are interactive controls that users can click with their mouse. This type of [[PDFField]] is not stateful. The purp |
| `pdf-lib` | `PDFCheckBox` | `() => PDFCheckBox` | `acroField`, `check`, `uncheck`, `isChecked`, `addToPage`, `needsAppearancesUpdate`, `defaultUpdateAppearances`, `updateAppearances`, `updateWidgetAppearance` | Represents a check box field of a [[PDFForm]]. [[PDFCheckBox]] fields are interactive boxes that users can click with their mouse. This type of [[PDFField]] has two states: `on` an |
| `pdf-lib` | `PDFDropdown` | `() => PDFDropdown` | `acroField`, `getOptions`, `getSelected`, `setOptions`, `addOptions`, `select`, `clear`, `setFontSize`, `isEditable`, `enableEditing`, `disableEditing`, `isSorted`, `enableSorting`, `disableSorting`, `isMultiselect` | Represents a dropdown field of a [[PDFForm]]. [[PDFDropdown]] fields are interactive text boxes that display a single element (the currently selected value). The purpose of a dropd |
| `pdf-lib` | `PDFField` | `(acroField: PDFAcroTerminal, ref: PDFRef, doc: PDFDocument) => PDFField` | `acroField`, `ref`, `doc`, `getName`, `isReadOnly`, `enableReadOnly`, `disableReadOnly`, `isRequired`, `enableRequired`, `disableRequired`, `isExported`, `enableExporting`, `disableExporting`, `needsAppearancesUpdate`, `defaultUpdateAppearances` | Represents a field of a [[PDFForm]]. This class is effectively abstract. All fields in a [[PDFForm]] will actually be an instance of a subclass of this class. Note that each field  |
| `pdf-lib` | `PDFForm` | `() => PDFForm` | `acroForm`, `doc`, `dirtyFields`, `defaultFontCache`, `hasXFA`, `deleteXFA`, `getFields`, `getFieldMaybe`, `getField`, `getButton`, `getCheckBox`, `getDropdown`, `getOptionList`, `getRadioGroup`, `getSignature` | Represents the interactive form of a [[PDFDocument]]. Interactive forms (sometimes called _AcroForms_) are collections of fields designed to gather information from a user. A PDF d |
| `pdf-lib` | `PDFOptionList` | `() => PDFOptionList` | `acroField`, `getOptions`, `getSelected`, `setOptions`, `addOptions`, `select`, `clear`, `setFontSize`, `isSorted`, `enableSorting`, `disableSorting`, `isMultiselect`, `enableMultiselect`, `disableMultiselect`, `isSelectOnClick` | Represents an option list field of a [[PDFForm]]. [[PDFOptionList]] fields are interactive lists of options. The purpose of an option list is to enable users to select one or more  |
| `pdf-lib` | `PDFRadioGroup` | `() => PDFRadioGroup` | `acroField`, `getOptions`, `getSelected`, `select`, `clear`, `isOffToggleable`, `enableOffToggling`, `disableOffToggling`, `isMutuallyExclusive`, `enableMutualExclusion`, `disableMutualExclusion`, `addOptionToPage`, `needsAppearancesUpdate`, `defaultUpdateAppearances`, `updateAppearances` | Represents a radio group field of a [[PDFForm]]. [[PDFRadioGroup]] fields are collections of radio buttons. The purpose of a radio group is to enable users to select one option fro |
| `pdf-lib` | `PDFSignature` | `() => PDFSignature` | `acroField`, `needsAppearancesUpdate` | Represents a signature field of a [[PDFForm]]. [[PDFSignature]] fields are digital signatures. `pdf-lib` does not currently provide any specialized APIs for creating digital signat |
| `pdf-lib` | `PDFTextField` | `() => PDFTextField` | `acroField`, `getText`, `setText`, `getAlignment`, `setAlignment`, `getMaxLength`, `setMaxLength`, `removeMaxLength`, `setImage`, `setFontSize`, `isMultiline`, `enableMultiline`, `disableMultiline`, `isPassword`, `enablePassword` | Represents a text field of a [[PDFForm]]. [[PDFTextField]] fields are boxes that display text entered by the user. The purpose of a text field is to enable users to enter text or v |
| `pdf-lib` | `EncryptedPDFError` | `() => EncryptedPDFError` | — | — |
| `pdf-lib` | `FontkitNotRegisteredError` | `() => FontkitNotRegisteredError` | — | — |
| `pdf-lib` | `ForeignPageError` | `() => ForeignPageError` | — | — |
| `pdf-lib` | `RemovePageFromEmptyDocumentError` | `() => RemovePageFromEmptyDocumentError` | — | — |
| `pdf-lib` | `NoSuchFieldError` | `(name: string) => NoSuchFieldError` | — | — |
| `pdf-lib` | `UnexpectedFieldTypeError` | `(name: string, expected: any, actual: any) => UnexpectedFieldTypeError` | — | — |
| `pdf-lib` | `MissingOnValueCheckError` | `(onValue: any) => MissingOnValueCheckError` | — | — |
| `pdf-lib` | `FieldAlreadyExistsError` | `(name: string) => FieldAlreadyExistsError` | — | — |
| `pdf-lib` | `InvalidFieldNamePartError` | `(namePart: string) => InvalidFieldNamePartError` | — | — |
| `pdf-lib` | `FieldExistsAsNonTerminalError` | `(name: string) => FieldExistsAsNonTerminalError` | — | — |
| `pdf-lib` | `RichTextFieldReadError` | `(fieldName: string) => RichTextFieldReadError` | — | — |
| `pdf-lib` | `CombedTextLayoutError` | `(lineLength: number, cellCount: number) => CombedTextLayoutError` | — | — |
| `pdf-lib` | `ExceededMaxLengthError` | `(textLength: number, maxLength: number, name: string) => ExceededMaxLengthError` | — | — |
| `pdf-lib` | `InvalidMaxLengthError` | `(textLength: number, maxLength: number, name: string) => InvalidMaxLengthError` | — | — |
| `pdf-lib` | `PDFContext` | `() => PDFContext` | `largestObjectNumber`, `header`, `trailerInfo`, `rng`, `indirectObjects`, `pushGraphicsStateContentStreamRef`, `popGraphicsStateContentStreamRef`, `assign`, `nextRef`, `register`, `delete`, `lookupMaybe`, `lookup`, `getObjectRef`, `enumerateIndirectObjects` | — |
| `pdf-lib` | `PDFObjectCopier` | `() => PDFObjectCopier` | `src`, `dest`, `traversedObjects`, `copy`, `copyPDFPage`, `copyPDFDict`, `copyPDFArray`, `copyPDFStream`, `copyPDFIndirectObject` | PDFObjectCopier copies PDFObjects from a src context to a dest context. The primary use case for this is to copy pages between PDFs. _Copying_ an object with a PDFObjectCopier is d |
| `pdf-lib` | `PDFWriter` | `(context: PDFContext, objectsPerTick: number) => PDFWriter` | `context`, `objectsPerTick`, `parsedObjects`, `serializeToBuffer`, `computeIndirectObjectSize`, `createTrailerDict`, `computeBufferSize`, `shouldWaitForTick` | — |
| `pdf-lib` | `PDFStreamWriter` | `() => PDFStreamWriter` | `encodeStreams`, `objectsPerStream`, `computeBufferSize` | — |
| `pdf-lib` | `PDFHeader` | `() => PDFHeader` | `major`, `minor`, `toString`, `sizeInBytes`, `copyBytesInto` | — |
| `pdf-lib` | `PDFTrailer` | `() => PDFTrailer` | `lastXRefOffset`, `toString`, `sizeInBytes`, `copyBytesInto` | — |

## Exported Variables, Constants & Components

| Subpath | Export Name | Type / Value Shape | Notes |
| :--- | :--- | :--- | :--- |
| `pdf-lib` | `PageSizes` | `{ '4A0': [number, number]; '2A0': [number, number]; A0: [number, number]; A1: [number, number]; A...` | — |
| `pdf-lib` | `PDFNull` | `PDFNull` | — |
| `pdf-lib` | `escapedNewlineChars` | `string[]` | — |
| `pdf-lib` | `newlineChars` | `string[]` | — |
| `pdf-lib` | `StandardFontValues` | `any[]` | — |

## Options, Config Variables & Exported Types

| Subpath | Type / Interface | Key Fields / Properties |
| :--- | :--- | :--- |
| `pdf-lib` | `Embeddable` | A PDF entity, like images or fonts, which needs to be embedded into the document before saving. |
| `pdf-lib` | `AppearanceMapping` | ***************** Appearance Provider Utility Types *********************** |
| `pdf-lib` | `AppearanceProviderFor` | — |
| `pdf-lib` | `TextAlignment` | `Left`, `Center`, `Right` |
| `pdf-lib` | `TextPosition` | — |
| `pdf-lib` | `LayoutBounds` | — |
| `pdf-lib` | `LayoutTextOptions` | — |
| `pdf-lib` | `MultilineTextLayout` | — |
| `pdf-lib` | `LayoutCombedTextOptions` | — |
| `pdf-lib` | `CombedTextLayout` | — |
| `pdf-lib` | `LayoutSinglelineTextOptions` | — |
| `pdf-lib` | `SinglelineTextLayout` | — |
| `pdf-lib` | `ColorTypes` | `Grayscale`, `RGB`, `CMYK` |
| `pdf-lib` | `Grayscale` | — |
| `pdf-lib` | `RGB` | — |
| `pdf-lib` | `CMYK` | — |
| `pdf-lib` | `Color` | — |
| `pdf-lib` | `ImageAlignment` | `Left`, `Center`, `Right` |
| `pdf-lib` | `DrawTextOptions` | — |
| `pdf-lib` | `DrawLinesOfTextOptions` | — |
| `pdf-lib` | `DrawTextLinesOptions` | — |
| `pdf-lib` | `LineCapStyle` | `Butt`, `Round`, `Projecting` |
| `pdf-lib` | `LineJoinStyle` | `Miter`, `Round`, `Bevel` |
| `pdf-lib` | `TextRenderingMode` | `Fill`, `Outline`, `FillAndOutline`, `Invisible`, `FillAndClip`, `OutlineAndClip`, `FillAndOutlineAndClip`, `Clip` |
| `pdf-lib` | `RotationTypes` | `Degrees`, `Radians` |
| `pdf-lib` | `Radians` | — |
| `pdf-lib` | `Degrees` | — |
| `pdf-lib` | `Rotation` | — |
| `pdf-lib` | `BlendMode` | `Normal`, `Multiply`, `Screen`, `Overlay`, `Darken`, `Lighten`, `ColorDodge`, `ColorBurn`, `HardLight`, `SoftLight`, `Difference`, `Exclusion` |
| `pdf-lib` | `PDFPageDrawTextOptions` | — |
| `pdf-lib` | `PDFPageDrawImageOptions` | — |
| `pdf-lib` | `PDFPageDrawPageOptions` | — |
| `pdf-lib` | `PDFPageDrawSVGOptions` | — |
| `pdf-lib` | `PDFPageDrawLineOptions` | — |
| `pdf-lib` | `PDFPageDrawRectangleOptions` | — |
| `pdf-lib` | `PDFPageDrawSquareOptions` | — |
| `pdf-lib` | `PDFPageDrawEllipseOptions` | — |
| `pdf-lib` | `PDFPageDrawCircleOptions` | — |
| `pdf-lib` | `ParseSpeeds` | `Fastest`, `Fast`, `Medium`, `Slow` |
| `pdf-lib` | `AttachmentOptions` | — |
| `pdf-lib` | `SaveOptions` | — |
| `pdf-lib` | `Base64SaveOptions` | — |
| `pdf-lib` | `LoadOptions` | — |
| `pdf-lib` | `CreateOptions` | — |
| `pdf-lib` | `EmbedFontOptions` | — |

_Showing first 45 of 63 exported types/interfaces._

## Deprecations & Latest Approach

The following `@deprecated` symbols/options were detected in the installed declarations:

- **`drawEllipsePath`** (`pdf-lib`): Marked @deprecated in declaration.
- **`PDFNumber.value`** (`pdf-lib`): in favor of [[PDFNumber.asNumber]]
- **`PDFName.value`** (`pdf-lib`): in favor of [[PDFName.asString]]
- **`(declaration)`** (`cjs/api/operations.d.ts`): /** @deprecated */ export declare const drawEllipsePath: (config: { x: number \| PDFNumber;
