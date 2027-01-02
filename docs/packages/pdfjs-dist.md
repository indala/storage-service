# `pdfjs-dist`

- **Installed Version**: `6.5.438` (`package.json` range: `6.5.438`)
- **Dependency Type**: `dependency`
- **Description**: Generic build of Mozilla's PDF.js library.
- **License**: `Apache-2.0`
- **Homepage**: https://mozilla.github.io/pdf.js/
- **Project Usage**: Imported in **1** file(s)

## Package Entrypoints & Exports

- **Main**: `build/pdf.mjs`
- **Types**: `types/src/pdf.d.ts`

## Usage in This Repository

- **Imported Subpaths**: `pdfjs-dist/legacy/build/pdf.mjs`, `pdfjs-dist/types/src/display/api`
- **Files**:
  - `src/process/grobid/regex-reference.service.ts`

### Imported Symbols Observed

| File | Subpath | Imported Clause |
| :--- | :--- | :--- |
| `src/process/grobid/regex-reference.service.ts` | `pdfjs-dist/legacy/build/pdf.mjs` | `{ getDocument }` |
| `src/process/grobid/regex-reference.service.ts` | `pdfjs-dist/types/src/display/api` | `{ TextItem }` |

## Exported Functions & Hooks

| Subpath | Function / Hook | Arguments & Return Signature | Notes |
| :--- | :--- | :--- | :--- |
| `pdfjs-dist/types/src/display/api` | `getDocument` | `(src?: DocumentInitParameters \| undefined) => PDFDocumentLoadingTask` | This is the main entry point for loading a PDF and interacting with it. NOTE: If a URL is used to fetch the PDF data a standard Fetch API call (or XHR as fallback) is used, which m |
| `pdfjs-dist` | `applyOpacity` | `(color: any, opacity: any) => any` | — |
| `pdfjs-dist` | `createValidAbsoluteUrl` | `(url: string \| URL, baseUrl?: string \| URL \| undefined, options?: object \| undefined) => URL \| null` | Attempts to create a valid absolute URL. |
| `pdfjs-dist` | `fetchData` | `(url: any, type?: string \| undefined) => Promise<any>` | This file contains helper functions that: - Directly, or indirectly, access the DOM. - Are only invoked from code running in the main-thread. |
| `pdfjs-dist` | `findContrastColor` | `(baseColor: number[], fixedColor: number[]) => string` | Find a color that has sufficient contrast against a fixed color. The luminance (in HSL color space) of the base color is adjusted until the contrast ratio between the base color an |
| `pdfjs-dist` | `getDocument` | `(src?: DocumentInitParameters \| undefined) => PDFDocumentLoadingTask` | This is the main entry point for loading a PDF and interacting with it. NOTE: If a URL is used to fetch the PDF data a standard Fetch API call (or XHR as fallback) is used, which m |
| `pdfjs-dist` | `getFilenameFromUrl` | `(url: string) => string` | Gets the filename from a given URL. |
| `pdfjs-dist` | `getPdfFilenameFromUrl` | `(url: string, defaultFilename?: string \| undefined) => string` | Returns the filename or guessed filename from the url (see issue 3455). |
| `pdfjs-dist` | `getRGB` | `(color: any) => any[]` | — |
| `pdfjs-dist` | `getRGBA` | `(color: any) => any[] \| null` | — |
| `pdfjs-dist` | `getUuid` | `() => string` | — |
| `pdfjs-dist` | `isDataScheme` | `(url: any) => boolean` | — |
| `pdfjs-dist` | `isPdfFile` | `(filename: any) => boolean` | — |
| `pdfjs-dist` | `isValidExplicitDest` | `(dest?: any) => boolean` | — |
| `pdfjs-dist` | `makeArr` | `() => never[]` | — |
| `pdfjs-dist` | `makeMap` | `() => Map<any, any>` | — |
| `pdfjs-dist` | `makeObj` | `() => any` | — |
| `pdfjs-dist` | `makeSet` | `() => Set<any>` | — |
| `pdfjs-dist` | `MathClamp` | `(v: any, min: any, max: any) => number` | — |
| `pdfjs-dist` | `noContextMenu` | `(e: any) => void` | Event handler to suppress context menu. |
| `pdfjs-dist` | `normalizeUnicode` | `(str: any) => any` | — |
| `pdfjs-dist` | `renderRichText` | `(__0: { html: any; dir: any; className: any; }, container: any) => void` | — |
| `pdfjs-dist` | `setLayerDimensions` | `(div: HTMLDivElement, viewport: PageViewport, mustFlip?: boolean \| undefined, mustRotate?: boolean \| undefined) => void` | — |
| `pdfjs-dist` | `shadow` | `(obj: any, prop: any, value: any, nonSerializable?: boolean \| undefined) => any` | — |
| `pdfjs-dist` | `stopEvent` | `(e: any) => void` | — |
| `pdfjs-dist` | `updateUrlHash` | `(url: string \| URL, hash: string, allowRel?: boolean \| undefined) => string` | Remove, or replace, the hash property of the URL. |

## Exported Classes & Constructors

| Subpath | Class | Constructor Signature | Key Members | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `pdfjs-dist/types/src/display/api` | `PDFDataRangeTransport` | `(length: number, initialData: Uint8Array<ArrayBufferLike> \| null, progressiveDone?: boolean \| undefined, contentDispositionFilename?: string \| undefined) => PDFDataRangeTransport` | `length`, `initialData`, `progressiveDone`, `contentDispositionFilename`, `onDataRange`, `onDataProgressiveRead`, `onDataProgressiveDone`, `transportReady`, `requestDataRange`, `abort` | Abstract class to support range requests file loading. NOTE: The TypedArrays passed to the constructor and relevant methods below will generally be transferred to the worker-thread |
| `pdfjs-dist/types/src/display/api` | `PDFDocumentLoadingTask` | `() => PDFDocumentLoadingTask` | `docId`, `destroyed`, `onPassword`, `onProgress`, `promise`, `destroy`, `getData` | The loading task controls the operations required to load a PDF document (such as network requests) and provides a way to listen for completion, after which individual pages can be |
| `pdfjs-dist/types/src/display/api` | `PDFDocumentProxy` | `(pdfInfo: any, transport: any) => PDFDocumentProxy` | `pagesMapper`, `annotationStorage`, `canvasFactory`, `filterFactory`, `numPages`, `fingerprints`, `isPureXfa`, `allXfaHtml`, `getPage`, `getPageIndex`, `getDestinations`, `getDestination`, `getPageLabels`, `getPageLayout`, `getPageMode` | Proxy to a `PDFDocument` in the worker thread. |
| `pdfjs-dist/types/src/display/api` | `PDFPageProxy` | `(pageIndex: any, pageInfo: any, transport: any, pagesMapper: any, pdfBug?: boolean \| undefined) => PDFPageProxy` | `commonObjs`, `objs`, `destroyed`, `recordedBBoxes`, `imageCoordinates`, `clone`, `pageNumber`, `rotate`, `ref`, `userUnit`, `view`, `getViewport`, `getAnnotations`, `getJSActions`, `filterFactory` | Proxy to a `PDFPage` in the worker thread. |
| `pdfjs-dist/types/src/display/api` | `PDFWorker` | `(__0?: { name?: null \| undefined; port?: null \| undefined; verbosity?: number \| undefined; } \|...) => PDFWorker` | `name`, `destroyed`, `verbosity`, `promise`, `port`, `messageHandler`, `destroy` | PDF.js web worker abstraction that controls the instantiation of PDF documents. Message handlers are used to pass information from the main thread to the worker thread and vice ver |
| `pdfjs-dist/types/src/display/api` | `RenderTask` | `(internalRenderTask: any) => RenderTask` | `onContinue`, `onError`, `onFrame`, `promise`, `cancel`, `separateAnnots`, `imageCoordinates`, `isWorkerRendering` | Allows controlling of the rendering tasks. |
| `pdfjs-dist` | `AbortException` | `(msg: any) => AbortException` | — | Error used to indicate task cancellation. |
| `pdfjs-dist` | `AnnotationEditorLayer` | `(__0: AnnotationEditorLayerOptions) => AnnotationEditorLayer` | `pageIndex`, `div`, `viewport`, `drawLayer`, `isEmpty`, `isInvisible`, `updateToolbar`, `updateMode`, `hasTextLayer`, `setEditingState`, `addCommands`, `cleanUndoStack`, `toggleDrawing`, `togglePointerEvents`, `toggleAnnotationLayerPointerEvents` | Manage all the different editors on a page. |
| `pdfjs-dist` | `AnnotationEditorUIManager` | `(container: any, viewer: any, viewerAlert: any, altTextManager: any, commentManager: any, signatureManager: any, eventBus: any, pdfDocument: any, pageColors: any, highlightColors: any, enableHighlightFloatingButton: any, enableUpdatedAddImage: any, enableNewAltTextWhenAddingImage: any, mlManager: any, editorUndoBar: any, supportsPinchToZoom: any, keepToolbarInPage: any) => AnnotationEditorUIManager` | `viewParameters`, `isShiftKeyDown`, `destroy`, `combinedSignal`, `mlManager`, `useNewAltTextFlow`, `useNewAltTextWhenAddingImage`, `hcmFilter`, `direction`, `highlightColors`, `highlightColorNames`, `getNonHCMColor`, `getNonHCMColorName`, `setCurrentDrawingSession`, `setMainHighlightColorPicker` | A pdf has several pages and each of them when it will rendered will have an AnnotationEditorLayer which will contain the some new Annotations associated to an editor in order to mo |
| `pdfjs-dist` | `AnnotationLayer` | `(__0: { div: any; accessibilityManager: any; annotationCanvasMap: any; annotationEditorUIMana...) => AnnotationLayer` | `zIndex`, `div`, `page`, `viewport`, `popupShow`, `hasEditableAnnotations`, `render`, `addLinkAnnotations`, `update`, `destroy`, `refreshCanvases`, `getEditableAnnotations`, `getEditableAnnotation`, `addFakeAnnotation`, `removeAnnotation` | Manage the layer containing all the annotations. |
| `pdfjs-dist` | `ColorPicker` | `(__0: { editor?: null \| undefined; uiManager?: null \| undefined; }) => ColorPicker` | `renderButton`, `renderMainDropdown`, `hideDropdown`, `update`, `destroy` | ColorPicker class provides a color picker for the annotation editor. It displays a dropdown with some predefined colors and allows the user to select a color for the annotation. |
| `pdfjs-dist` | `CSSConstants` | `() => CSSConstants` | — | — |
| `pdfjs-dist` | `DOMSVGFactory` | `() => DOMSVGFactory` | — | — |
| `pdfjs-dist` | `DrawLayer` | `(__0: DrawLayerOptions) => DrawLayer` | `pageIndex`, `setParent`, `draw`, `drawOutline`, `finalizeDraw`, `updateProperties`, `updateParent`, `remove`, `destroy` | Manage the SVGs drawn on top of the page canvas. It's important to have them directly on top of the canvas because we want to be able to use mix-blend-mode for some of them. |
| `pdfjs-dist` | `FeatureTest` | `() => FeatureTest` | — | — |
| `pdfjs-dist` | `GlobalWorkerOptions` | `() => GlobalWorkerOptions` | — | — |
| `pdfjs-dist` | `InvalidPDFException` | `(msg: any) => InvalidPDFException` | — | — |
| `pdfjs-dist` | `OutputScale` | `() => OutputScale` | `sx`, `sy`, `scaled`, `symmetric`, `limitCanvas` | Scale factors for the canvas, necessary with HiDPI displays. |
| `pdfjs-dist` | `PasswordException` | `(msg: any, code: any) => PasswordException` | `code` | — |
| `pdfjs-dist` | `PDFDataRangeTransport` | `(length: number, initialData: Uint8Array<ArrayBufferLike> \| null, progressiveDone?: boolean \| undefined, contentDispositionFilename?: string \| undefined) => PDFDataRangeTransport` | `length`, `initialData`, `progressiveDone`, `contentDispositionFilename`, `onDataRange`, `onDataProgressiveRead`, `onDataProgressiveDone`, `transportReady`, `requestDataRange`, `abort` | Abstract class to support range requests file loading. NOTE: The TypedArrays passed to the constructor and relevant methods below will generally be transferred to the worker-thread |
| `pdfjs-dist` | `PDFDateString` | `() => PDFDateString` | — | — |
| `pdfjs-dist` | `PDFWorker` | `(__0?: { name?: null \| undefined; port?: null \| undefined; verbosity?: number \| undefined; } \|...) => PDFWorker` | `name`, `destroyed`, `verbosity`, `promise`, `port`, `messageHandler`, `destroy` | PDF.js web worker abstraction that controls the instantiation of PDF documents. Message handlers are used to pass information from the main thread to the worker thread and vice ver |
| `pdfjs-dist` | `PixelsPerInch` | `() => PixelsPerInch` | — | — |
| `pdfjs-dist` | `RenderingCancelledException` | `(msg: any, extraDelay?: number \| undefined) => RenderingCancelledException` | `extraDelay` | — |
| `pdfjs-dist` | `ResponseException` | `(msg: any, status: any, missing: any) => ResponseException` | `status`, `missing` | — |
| `pdfjs-dist` | `SignatureExtractor` | `() => SignatureExtractor` | — | Basic text editor in order to create a Signature annotation. |
| `pdfjs-dist` | `TextLayer` | `(__0: TextLayerParameters) => TextLayer` | `render`, `update`, `cancel`, `textDivs`, `textContentItemsStr` | — |
| `pdfjs-dist` | `TextLayerImages` | `(minSize: any, coordinates: any, viewport: any, getPageCanvas: any) => TextLayerImages` | `render` | Used to manage paceholder <canvas> elements that, when right-clicked on, are populated with the corresponding image extracted from the PDF page. |
| `pdfjs-dist` | `TouchManager` | `(__0: TouchManagerOptions) => TouchManager` | `MIN_TOUCH_DISTANCE_TO_PINCH`, `MIN_TOUCH_DISTANCE_TO_SCALE`, `destroy` | — |
| `pdfjs-dist` | `Util` | `() => Util` | — | — |
| `pdfjs-dist` | `XfaLayer` | `() => XfaLayer` | — | — |

## Exported Variables, Constants & Components

| Subpath | Export Name | Type / Value Shape | Notes |
| :--- | :--- | :--- | :--- |
| `pdfjs-dist/types/src/display/api` | `build` | `string` | — |
| `pdfjs-dist/types/src/display/api` | `version` | `string` | — |
| `pdfjs-dist` | `build` | `string` | — |
| `pdfjs-dist` | `SupportedImageMimeTypes` | `Set<string>` | — |
| `pdfjs-dist` | `version` | `string` | — |

## Options, Config Variables & Exported Types

| Subpath | Type / Interface | Key Fields / Properties |
| :--- | :--- | :--- |
| `pdfjs-dist/types/src/display/api` | `TypedArray` | — |
| `pdfjs-dist/types/src/display/api` | `RefProxy` | — |
| `pdfjs-dist/types/src/display/api` | `DocumentInitParameters` | Document initialization / loading parameters object. |
| `pdfjs-dist/types/src/display/api` | `OnProgressParameters` | — |
| `pdfjs-dist/types/src/display/api` | `GetViewportParameters` | Page getViewport parameters. |
| `pdfjs-dist/types/src/display/api` | `getTextContentParameters` | Page getTextContent parameters. |
| `pdfjs-dist/types/src/display/api` | `TextContent` | Page text content. |
| `pdfjs-dist/types/src/display/api` | `TextItem` | Page text content part. |
| `pdfjs-dist/types/src/display/api` | `TextMarkedContent` | Page text marked content part. |
| `pdfjs-dist/types/src/display/api` | `TextStyle` | Text style. |
| `pdfjs-dist/types/src/display/api` | `GetAnnotationsParameters` | Page annotation parameters. |
| `pdfjs-dist/types/src/display/api` | `RenderParameters` | Page render parameters. |
| `pdfjs-dist/types/src/display/api` | `OperationsFilter` | — |
| `pdfjs-dist/types/src/display/api` | `GetOperatorListParameters` | Page getOperatorList parameters. |
| `pdfjs-dist/types/src/display/api` | `StructTreeNode` | Structure tree node. The root node will have a role "Root". |
| `pdfjs-dist/types/src/display/api` | `StructTreeContent` | Structure tree content. |
| `pdfjs-dist/types/src/display/api` | `PDFOperatorList` | PDF page operator list. |
| `pdfjs-dist/types/src/display/api` | `PDFWorkerParameters` | — |
| `pdfjs-dist` | `OnProgressParameters` | — |
| `pdfjs-dist` | `PDFDocumentLoadingTask` | — |
| `pdfjs-dist` | `PDFDocumentProxy` | — |
| `pdfjs-dist` | `PDFPageProxy` | — |
| `pdfjs-dist` | `RenderTask` | — |
| `pdfjs-dist` | `PageViewport` | — |

## Deprecations & Latest Approach

- No `@deprecated` JSDoc markers were found in the scanned `.d.ts` declarations for this installed version.
