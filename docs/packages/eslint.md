# `eslint`

- **Installed Version**: `10.17.0` (`package.json` range: `^10.17.0`)
- **Dependency Type**: `devDependency`
- **Description**: An AST-based pattern checker for JavaScript.
- **License**: `MIT`
- **Homepage**: https://eslint.org
- **Project Usage**: Not directly imported in `src/` (CLI, config, peer, or unused)

## Package Entrypoints & Exports

- **Main**: `./lib/api.js`
- **Types**: `./lib/types/index.d.ts`
- **CLI Binaries**: `eslint` (`./bin/eslint.js`)
- **Export Subpaths**: `eslint`, `eslint/config`, `eslint/package.json`, `eslint/use-at-your-own-risk`, `eslint/rules`, `eslint/universal`
- **Peer Dependencies**: `jiti@*`

## Exported Functions & Hooks

| Subpath | Function / Hook | Arguments & Return Signature | Notes |
| :--- | :--- | :--- | :--- |
| `eslint` | `loadESLint` | `() => Promise<typeof ESLint>` | Loads the correct `ESLint` constructor. |
| `eslint/use-at-your-own-risk` | `shouldUseFlatConfig` | `() => Promise<true>` | **DEPRECATED**: Marked @deprecated in declaration. |

## Exported Classes & Constructors

| Subpath | Class | Constructor Signature | Key Members | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `eslint` | `SourceCode` | `(text: string, ast: Program) => SourceCode` | `text`, `ast`, `lines`, `hasBOM`, `parserServices`, `scopeManager`, `visitorKeys`, `getLoc`, `getRange`, `getText`, `getLines`, `getAllComments`, `getAncestors`, `getDeclaredVariables`, `getNodeByRangeIndex` | — |
| `eslint` | `Linter` | `(options?: { cwd?: string \| undefined; configType?: "flat" \| undefined; } \| undefined) => Linter` | `version`, `verify`, `verifyAndFix`, `getSourceCode`, `getTimes`, `getFixPassCount` | — |
| `eslint` | `ESLint` | `(options?: Options \| undefined) => ESLint` | `lintFiles`, `lintText`, `getRulesMetaForResults`, `hasFlag`, `calculateConfigForFile`, `findConfigFile`, `isPathIgnored`, `loadFormatter` | — |
| `eslint` | `RuleTester` | `(config?: any) => RuleTester` | `run` | — |
| `eslint/universal` | `Linter` | `(options?: { cwd?: string \| undefined; configType?: "flat" \| undefined; } \| undefined) => Linter` | `version`, `verify`, `verifyAndFix`, `getSourceCode`, `getTimes`, `getFixPassCount` | — |

## Exported Variables, Constants & Components

| Subpath | Export Name | Type / Value Shape | Notes |
| :--- | :--- | :--- | :--- |
| `eslint/use-at-your-own-risk` | `builtinRules` | `Map<string, Rule.RuleModule>` | **DEPRECATED**: Marked @deprecated in declaration. |

## Options, Config Variables & Exported Types

| Subpath | Type / Interface | Key Fields / Properties |
| :--- | :--- | :--- |
| `eslint` | `JSXIdentifier` | — |
| `eslint` | `JSSyntaxElement` | — |
| `eslint` | `JSRuleDefinitionTypeOptions` | — |
| `eslint` | `JSRuleDefinition` | — |
| `eslint/rules` | `NoRestrictedImportPathCommonOptions` | — |
| `eslint/rules` | `EitherImportNamesOrAllowImportName` | — |
| `eslint/rules` | `ValidNoRestrictedImportPathOptions` | — |
| `eslint/rules` | `NoRestrictedImportPatternCommonOptions` | — |
| `eslint/rules` | `EitherGroupOrRegEx` | — |
| `eslint/rules` | `EitherNameSpecifiers` | — |
| `eslint/rules` | `ValidNoRestrictedImportPatternOptions` | — |
| `eslint/rules` | `CapitalizedCommentsCommonOptions` | — |
| `eslint/rules` | `ESLintRules` | — |

## Deprecations & Latest Approach

The following `@deprecated` symbols/options were detected in the installed declarations:

- **`shouldUseFlatConfig`** (`eslint/use-at-your-own-risk`): Marked @deprecated in declaration.
- **`builtinRules`** (`eslint/use-at-your-own-risk`): Marked @deprecated in declaration.
- **`(declaration)`** (`lib/types/index.d.ts`): /** @deprecated Use `ReportDescriptorOptions` instead. */ type ReportDescriptorOptionsBase = Omit<ViolationReportBase, "suggest">;
- **`(declaration)`** (`lib/types/index.d.ts`): /** @deprecated Use `Config` instead of `FlatConfig` */ type FlatConfig<Rules extends RulesConfig = RulesConfig> = Config<Rules>;
- **`(declaration)`** (`lib/types/rules.d.ts`): * @deprecated since 8.53.0. * Formatting rules are being moved out of ESLint core. * Please, use [`array-bracket-newline`](https://eslint.style/rules/array-bracket-newline) in [`@stylistic/eslint-plugin`](https://eslint.
- **`(declaration)`** (`lib/types/rules.d.ts`): * @deprecated since 7.0.0. * Node.js rules were moved out of ESLint core. * Please, use [`callback-return`](https://github.com/eslint-community/eslint-plugin-n/tree/master/docs/rules/callback-return.md) in [`eslint-plugi
- **`(declaration)`** (`lib/types/rules.d.ts`): * @deprecated * @default 20 */
- **`(declaration)`** (`lib/types/rules.d.ts`): * @deprecated since 7.5.0. * The rule was renamed. * Please, use [`id-denylist`](https://eslint.org/docs/rules/id-denylist).
- **`(declaration)`** (`lib/types/rules.d.ts`): * @deprecated since 4.0.0. * Formatting rules are being moved out of ESLint core. * Please, use [`indent`](https://eslint.style/rules/indent) in [`@stylistic/eslint-plugin`](https://eslint.style).
- **`(declaration)`** (`lib/types/rules.d.ts`): * @deprecated since 9.3.0. * Formatting rules are being moved out of ESLint core. * Please, use [`line-comment-position`](https://eslint.style/rules/line-comment-position) in [`@stylistic/eslint-plugin`](https://eslint.s
- **`(declaration)`** (`lib/types/rules.d.ts`): * @deprecated since 4.0.0. * The rule was replaced with a more general rule. * Please, use [`padding-line-between-statements`](https://eslint.style/rules/padding-line-between-statements) in [`@stylistic/eslint-plugin`](h
- **`(declaration)`** (`lib/types/rules.d.ts`): * @deprecated * @default 4 */
- **`(declaration)`** (`lib/types/rules.d.ts`): * @deprecated * @default 10 */
- **`(declaration)`** (`lib/types/rules.d.ts`): * @deprecated * @default 3 */
- **`(declaration)`** (`lib/types/rules.d.ts`): * @deprecated Replaced with `countThis' * @default false */
- **`(declaration)`** (`lib/types/rules.d.ts`): * @deprecated since 5.1.0. * This rule was renamed. * Please, use [`no-shadow`](https://eslint.org/docs/rules/no-shadow).
- **`(declaration)`** (`lib/types/rules.d.ts`): * @deprecated */ enforceForLogicalOperands: never;
- **`(declaration)`** (`lib/types/rules.d.ts`): * @deprecated * @since 7.0.0-alpha.2 * @default false
- **`(declaration)`** (`lib/types/rules.d.ts`): * @deprecated since 3.3.0. * Renamed rule. * Please, use [`no-global-assign`](https://eslint.org/docs/rules/no-global-assign).
- **`(declaration)`** (`lib/types/rules.d.ts`): * @deprecated since 3.3.0. * Renamed rule. * Please, use [`no-unsafe-negation`](https://eslint.org/docs/rules/no-unsafe-negation).
- **`(declaration)`** (`lib/types/rules.d.ts`): * @deprecated since 8.50.0. * The new rule flags more situations where object literal syntax can be used, and it does not report a problem when the `Object` constructor is invoked with an argument. * Please, use [`no-obj
- **`(declaration)`** (`lib/types/rules.d.ts`): * @deprecated since 9.0.0. * The rule was replaced with a more general rule. * Please, use [`no-new-native-nonconstructor`](https://eslint.org/docs/latest/rules/no-new-native-nonconstructor).
- **`(declaration)`** (`lib/types/rules.d.ts`): * @deprecated since 8.46.0. * The original assumption of the rule no longer holds true because of engine optimization. * @see https://eslint.org/docs/latest/rules/no-return-await
- **`(declaration)`** (`lib/types/rules.d.ts`): * @deprecated since 3.3.0. * Formatting rules are being moved out of ESLint core. * Please, use [`function-call-spacing`](https://eslint.style/rules/function-call-spacing) in [`@stylistic/eslint-plugin`](https://eslint.s
- **`(declaration)`** (`lib/types/rules.d.ts`): * @deprecated since 3.9.0. * The original intention of this rule was misguided. * @see https://eslint.org/docs/latest/rules/prefer-reflect
