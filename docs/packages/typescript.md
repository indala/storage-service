# `typescript`

- **Installed Version**: `6.0.3` (`package.json` range: `^6.0.3`)
- **Dependency Type**: `devDependency`
- **Description**: TypeScript is a language for application scale JavaScript development
- **License**: `Apache-2.0`
- **Homepage**: https://www.typescriptlang.org/
- **Project Usage**: Not directly imported in `src/` (CLI, config, peer, or unused)

## Package Entrypoints & Exports

- **Main**: `./lib/typescript.js`
- **Types**: `./lib/typescript.d.ts`
- **CLI Binaries**: `tsc` (`./bin/tsc`), `tsserver` (`./bin/tsserver`)

## Exported Functions & Hooks

| Subpath | Function / Hook | Arguments & Return Signature | Notes |
| :--- | :--- | :--- | :--- |
| `typescript` | `tokenToString` | `(t: SyntaxKind) => string \| undefined` | — |
| `typescript` | `getPositionOfLineAndCharacter` | `(sourceFile: SourceFileLike, line: number, character: number) => number` | — |
| `typescript` | `getLineAndCharacterOfPosition` | `(sourceFile: SourceFileLike, position: number) => LineAndCharacter` | — |
| `typescript` | `isWhiteSpaceLike` | `(ch: number) => boolean` | — |
| `typescript` | `isWhiteSpaceSingleLine` | `(ch: number) => boolean` | Does not include line breaks. For that, see isWhiteSpaceLike. |
| `typescript` | `isLineBreak` | `(ch: number) => boolean` | — |
| `typescript` | `couldStartTrivia` | `(text: string, pos: number) => boolean` | — |
| `typescript` | `forEachLeadingCommentRange` | `(text: string, pos: number, cb: (pos: number, end: number, kind: CommentKind, hasTrailingNewLine: boolean) => U) => U \| undefined` | — |
| `typescript` | `forEachTrailingCommentRange` | `(text: string, pos: number, cb: (pos: number, end: number, kind: CommentKind, hasTrailingNewLine: boolean) => U) => U \| undefined` | — |
| `typescript` | `reduceEachLeadingCommentRange` | `(text: string, pos: number, cb: (pos: number, end: number, kind: CommentKind, hasTrailingNewLine: boolean, state: T) => U, state: T, initial: U) => U \| undefined` | — |
| `typescript` | `reduceEachTrailingCommentRange` | `(text: string, pos: number, cb: (pos: number, end: number, kind: CommentKind, hasTrailingNewLine: boolean, state: T) => U, state: T, initial: U) => U \| undefined` | — |
| `typescript` | `getLeadingCommentRanges` | `(text: string, pos: number) => CommentRange[] \| undefined` | — |
| `typescript` | `getTrailingCommentRanges` | `(text: string, pos: number) => CommentRange[] \| undefined` | — |
| `typescript` | `getShebang` | `(text: string) => string \| undefined` | Optionally, get the shebang |
| `typescript` | `isIdentifierStart` | `(ch: number, languageVersion: ScriptTarget \| undefined) => boolean` | — |
| `typescript` | `isIdentifierPart` | `(ch: number, languageVersion: ScriptTarget \| undefined, identifierVariant?: LanguageVariant \| undefined) => boolean` | — |
| `typescript` | `createScanner` | `(languageVersion: ScriptTarget, skipTrivia: boolean, languageVariant?: LanguageVariant \| undefined, textInitial?: string \| undefined, onError?: ErrorCallback \| undefined, start?: number \| undefined, length?: number \| undefined) => Scanner` | — |
| `typescript` | `isExternalModuleNameRelative` | `(moduleName: string) => boolean` | — |
| `typescript` | `sortAndDeduplicateDiagnostics` | `(diagnostics: readonly T[]) => SortedReadonlyArray<T>` | — |
| `typescript` | `getDefaultLibFileName` | `(options: CompilerOptions) => string` | — |
| `typescript` | `textSpanEnd` | `(span: TextSpan) => number` | — |
| `typescript` | `textSpanIsEmpty` | `(span: TextSpan) => boolean` | — |
| `typescript` | `textSpanContainsPosition` | `(span: TextSpan, position: number) => boolean` | — |
| `typescript` | `textSpanContainsTextSpan` | `(span: TextSpan, other: TextSpan) => boolean` | — |
| `typescript` | `textSpanOverlapsWith` | `(span: TextSpan, other: TextSpan) => boolean` | — |
| `typescript` | `textSpanOverlap` | `(span1: TextSpan, span2: TextSpan) => TextSpan \| undefined` | — |
| `typescript` | `textSpanIntersectsWithTextSpan` | `(span: TextSpan, other: TextSpan) => boolean` | — |
| `typescript` | `textSpanIntersectsWith` | `(span: TextSpan, start: number, length: number) => boolean` | — |
| `typescript` | `decodedTextSpanIntersectsWith` | `(start1: number, length1: number, start2: number, length2: number) => boolean` | — |
| `typescript` | `textSpanIntersectsWithPosition` | `(span: TextSpan, position: number) => boolean` | — |
| `typescript` | `textSpanIntersection` | `(span1: TextSpan, span2: TextSpan) => TextSpan \| undefined` | — |
| `typescript` | `createTextSpan` | `(start: number, length: number) => TextSpan` | — |
| `typescript` | `createTextSpanFromBounds` | `(start: number, end: number) => TextSpan` | — |
| `typescript` | `textChangeRangeNewSpan` | `(range: TextChangeRange) => TextSpan` | — |
| `typescript` | `textChangeRangeIsUnchanged` | `(range: TextChangeRange) => boolean` | — |
| `typescript` | `createTextChangeRange` | `(span: TextSpan, newLength: number) => TextChangeRange` | — |
| `typescript` | `collapseTextChangeRangesAcrossMultipleVersions` | `(changes: readonly TextChangeRange[]) => TextChangeRange` | Called to merge all the changes that occurred across several versions of a script snapshot into a single change. i.e. if a user keeps making successive edits to a script we will ha |
| `typescript` | `getTypeParameterOwner` | `(d: Declaration) => Declaration \| undefined` | — |
| `typescript` | `isParameterPropertyDeclaration` | `(node: Node, parent: Node) => boolean` | — |
| `typescript` | `isEmptyBindingPattern` | `(node: BindingName) => boolean` | — |
| `typescript` | `isEmptyBindingElement` | `(node: ArrayBindingElement) => boolean` | — |
| `typescript` | `walkUpBindingElementsAndPatterns` | `(binding: BindingElement) => VariableDeclaration \| ParameterDeclaration` | — |
| `typescript` | `getCombinedModifierFlags` | `(node: Declaration) => ModifierFlags` | — |
| `typescript` | `getCombinedNodeFlags` | `(node: Node) => NodeFlags` | — |
| `typescript` | `validateLocaleAndSetLanguage` | `(locale: string, sys: { getExecutingFilePath(): string; resolvePath(path: string): string; fileExists(fileNam..., errors?: Diagnostic[] \| undefined) => void` | Checks to see if the locale is in the appropriate format, and if it is, attempts to set the appropriate language. |
| `typescript` | `getOriginalNode` | `(node: Node) => Node` | — |
| `typescript` | `findAncestor` | `(node: Node \| undefined, callback: (element: Node) => element is T) => T \| undefined` | Iterates through the parent chain of a node and performs the callback on each parent until the callback returns a truthy value, then returns that value. If no such value is found,  |
| `typescript` | `isParseTreeNode` | `(node: Node) => boolean` | Gets a value indicating whether a node originated in the parse tree. |
| `typescript` | `getParseTreeNode` | `(node: Node \| undefined) => Node \| undefined` | Gets the original parse tree node for a node. |
| `typescript` | `escapeLeadingUnderscores` | `(identifier: string) => __String` | Add an extra underscore to identifiers that start with two underscores to avoid issues with magic names like '__proto__' |
| `typescript` | `unescapeLeadingUnderscores` | `(identifier: __String) => string` | Remove extra underscore from escaped identifier text content. |
| `typescript` | `idText` | `(identifierOrPrivateName: Identifier \| PrivateIdentifier) => string` | — |
| `typescript` | `identifierToKeywordKind` | `(node: Identifier) => KeywordSyntaxKind \| undefined` | If the text of an Identifier matches a keyword (including contextual and TypeScript-specific keywords), returns the SyntaxKind for the matching keyword. |
| `typescript` | `symbolName` | `(symbol: Symbol) => string` | — |
| `typescript` | `getNameOfJSDocTypedef` | `(declaration: JSDocTypedefTag) => Identifier \| PrivateIdentifier \| undefined` | — |
| `typescript` | `getNameOfDeclaration` | `(declaration: Declaration \| Expression \| undefined) => DeclarationName \| undefined` | — |
| `typescript` | `getDecorators` | `(node: HasDecorators) => readonly Decorator[] \| undefined` | — |
| `typescript` | `getModifiers` | `(node: HasModifiers) => readonly Modifier[] \| undefined` | — |
| `typescript` | `getJSDocParameterTags` | `(param: ParameterDeclaration) => readonly JSDocParameterTag[]` | Gets the JSDoc parameter tags for the node if present. |
| `typescript` | `getJSDocTypeParameterTags` | `(param: TypeParameterDeclaration) => readonly JSDocTemplateTag[]` | Gets the JSDoc type parameter tags for the node if present. |

_Showing first 60 of 488 exported functions._

## Exported Classes & Constructors

| Subpath | Class | Constructor Signature | Key Members | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `typescript` | `OperationCanceledException` | `() => OperationCanceledException` | — | — |

## Exported Variables, Constants & Components

| Subpath | Export Name | Type / Value Shape | Notes |
| :--- | :--- | :--- | :--- |
| `typescript` | `versionMajorMinor` | `"6.0"` | — |
| `typescript` | `version` | `string` | The version of the TypeScript compiler release |
| `typescript` | `sys` | `System` | — |
| `typescript` | `unchangedTextChangeRange` | `TextChangeRange` | — |
| `typescript` | `factory` | `NodeFactory` | — |
| `typescript` | `servicesVersion` | `"0.8"` | The version of the language service API |

## Options, Config Variables & Exported Types

| Subpath | Type / Interface | Key Fields / Properties |
| :--- | :--- | :--- |
| `typescript` | `MapLike` | Type of objects whose values are all of the same type. The `in` and `for-in` operators can *not* be safely used, since `Object.prototype` may be modified by outside code. |
| `typescript` | `SortedReadonlyArray` | — |
| `typescript` | `SortedArray` | — |
| `typescript` | `Path` | — |
| `typescript` | `TextRange` | — |
| `typescript` | `ReadonlyTextRange` | — |
| `typescript` | `SyntaxKind` | `Unknown`, `EndOfFileToken`, `SingleLineCommentTrivia`, `MultiLineCommentTrivia`, `NewLineTrivia`, `WhitespaceTrivia`, `ShebangTrivia`, `ConflictMarkerTrivia`, `NonTextFileMarkerTrivia`, `NumericLiteral`, `BigIntLiteral`, `StringLiteral` |
| `typescript` | `TriviaSyntaxKind` | — |
| `typescript` | `LiteralSyntaxKind` | — |
| `typescript` | `PseudoLiteralSyntaxKind` | — |
| `typescript` | `PunctuationSyntaxKind` | — |
| `typescript` | `KeywordSyntaxKind` | — |
| `typescript` | `ModifierSyntaxKind` | — |
| `typescript` | `KeywordTypeSyntaxKind` | — |
| `typescript` | `TokenSyntaxKind` | — |
| `typescript` | `JsxTokenSyntaxKind` | — |
| `typescript` | `JSDocSyntaxKind` | — |
| `typescript` | `NodeFlags` | `None`, `Let`, `Const`, `Using`, `AwaitUsing`, `NestedNamespace`, `Synthesized`, `Namespace`, `OptionalChain`, `ExportContext`, `ContainsThis`, `HasImplicitReturn` |
| `typescript` | `ModifierFlags` | `None`, `Public`, `Private`, `Protected`, `Readonly`, `Override`, `Export`, `Abstract`, `Ambient`, `Static`, `Accessor`, `Async` |
| `typescript` | `JsxFlags` | `None`, `IntrinsicNamedElement`, `IntrinsicIndexedElement`, `IntrinsicElement` |
| `typescript` | `Node` | — |
| `typescript` | `JSDocContainer` | — |
| `typescript` | `LocalsContainer` | — |
| `typescript` | `FlowContainer` | — |
| `typescript` | `HasJSDoc` | — |
| `typescript` | `HasType` | — |
| `typescript` | `HasTypeArguments` | — |
| `typescript` | `HasInitializer` | — |
| `typescript` | `HasExpressionInitializer` | — |
| `typescript` | `HasDecorators` | — |
| `typescript` | `HasModifiers` | — |
| `typescript` | `NodeArray` | — |
| `typescript` | `Token` | — |
| `typescript` | `EndOfFileToken` | — |
| `typescript` | `PunctuationToken` | — |
| `typescript` | `DotToken` | — |
| `typescript` | `DotDotDotToken` | — |
| `typescript` | `QuestionToken` | — |
| `typescript` | `ExclamationToken` | — |
| `typescript` | `ColonToken` | — |
| `typescript` | `EqualsToken` | — |
| `typescript` | `AmpersandAmpersandEqualsToken` | — |
| `typescript` | `BarBarEqualsToken` | — |
| `typescript` | `QuestionQuestionEqualsToken` | — |
| `typescript` | `AsteriskToken` | — |

_Showing first 45 of 770 exported types/interfaces._

## Deprecations & Latest Approach

The following `@deprecated` symbols/options were detected in the installed declarations:

- **`isAssertClause`** (`typescript`): Marked @deprecated in declaration.
- **`isAssertEntry`** (`typescript`): Marked @deprecated in declaration.
- **`FunctionLike`** (`typescript`): Use SignatureDeclaration
- **`ImportTypeAssertionContainer`** (`typescript`): Marked @deprecated in declaration.
- **`AssertionKey`** (`typescript`): Marked @deprecated in declaration.
- **`AssertEntry`** (`typescript`): Marked @deprecated in declaration.
- **`AssertClause`** (`typescript`): Marked @deprecated in declaration.
- **`ReadonlyUnderscoreEscapedMap`** (`typescript`): Use ReadonlyMap<__String, T> instead.
- **`UnderscoreEscapedMap`** (`typescript`): Use Map<__String, T> instead.
- **`ModuleResolutionKind.Classic`** (`typescript`): Marked @deprecated in declaration.
- **`ModuleResolutionKind.NodeJs`** (`typescript`): `NodeJs` was renamed to `Node10` to better reflect the version of Node that it targets. Use the new name or consider switching to a modern module resolution target.
- **`ModuleResolutionKind.Node10`** (`typescript`): Marked @deprecated in declaration.
- **`ModuleKind.None`** (`typescript`): Marked @deprecated in declaration.
- **`ModuleKind.AMD`** (`typescript`): Marked @deprecated in declaration.
- **`ModuleKind.UMD`** (`typescript`): Marked @deprecated in declaration.
- **`ModuleKind.System`** (`typescript`): Marked @deprecated in declaration.
- **`ImportsNotUsedAsValues`** (`typescript`): Marked @deprecated in declaration.
- **`ScriptTarget.ES3`** (`typescript`): Marked @deprecated in declaration.
- **`ScriptTarget.ES5`** (`typescript`): Marked @deprecated in declaration.
- **`EditorOptions`** (`typescript`): - consider using EditorSettings instead
- **`FormatCodeOptions`** (`typescript`): - consider using FormatCodeSettings instead
- **`RenameInfoOptions`** (`typescript`): Use `UserPreferences` instead.
- **`(declaration)`** (`lib/lib.dom.d.ts`): /** @deprecated `charCode` is inconsistent across environments, consider using `key` instead. */ charCode?: number; code?: string;
- **`(declaration)`** (`lib/lib.dom.d.ts`): /** @deprecated `keyCode` is inconsistent across environments, consider using `key` instead. */ keyCode?: number; location?: number;
- **`(declaration)`** (`lib/lib.dom.d.ts`): /** @deprecated */ which?: number; }
