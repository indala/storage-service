# `ts-jest`

- **Installed Version**: `29.4.15` (`package.json` range: `^29.4.15`)
- **Dependency Type**: `devDependency`
- **Description**: A Jest transformer with source map support that lets you use Jest to test projects written in TypeScript
- **License**: `MIT`
- **Homepage**: https://kulshekhar.github.io/ts-jest
- **Project Usage**: Not directly imported in `src/` (CLI, config, peer, or unused)

## Package Entrypoints & Exports

- **Main**: `dist/index.js`
- **Types**: `dist/index.d.ts`
- **CLI Binaries**: `ts-jest` (`cli.js`)
- **Peer Dependencies**: `@babel/core@>=7.0.0-beta.0 <9`, `@jest/transform@^29.0.0 || ^30.0.0`, `@jest/types@^29.0.0 || ^30.0.0`, `babel-jest@^29.0.0 || ^30.0.0`, `jest@^29.0.0 || ^30.0.0`, `jest-util@^29.0.0 || ^30.0.0`, `typescript@>=4.3 <7`

## Exported Functions & Hooks

| Subpath | Function / Hook | Arguments & Return Signature | Notes |
| :--- | :--- | :--- | :--- |
| `ts-jest` | `pathsToModuleNameMapper` | `(mapping: MapLike<string[]>, __1?: { prefix?: string \| undefined; useESM?: boolean \| undefined; } \| undefined) => Config.InitialOptions` | — |
| `ts-jest` | `createJestPreset` | `(legacy?: boolean \| undefined, allowJs?: boolean \| undefined, extraOptions?: any) => TsJestPresets` | **DEPRECATED**: use other functions below instead |
| `ts-jest` | `createDefaultPreset` | `(tsJestTransformOptions?: DefaultTransformOptions \| undefined) => DefaultPreset` | — |
| `ts-jest` | `createDefaultLegacyPreset` | `(tsJestTransformOptions?: DefaultTransformOptions \| undefined) => DefaultLegacyPreset` | — |
| `ts-jest` | `createJsWithTsPreset` | `(tsJestTransformOptions?: JsWithTsTransformOptions \| undefined) => JsWithTsPreset` | — |
| `ts-jest` | `createJsWithTsLegacyPreset` | `(tsJestTransformOptions?: JsWithTsTransformOptions \| undefined) => JsWithTsLegacyPreset` | — |
| `ts-jest` | `createJsWithBabelPreset` | `(tsJestTransformOptions?: JsWithBabelTransformerOptions \| undefined) => JsWithBabelPreset` | — |
| `ts-jest` | `createJsWithBabelLegacyPreset` | `(tsJestTransformOptions?: JsWithBabelTransformerOptions \| undefined) => JsWithBabelLegacyPreset` | — |
| `ts-jest` | `createDefaultEsmPreset` | `(tsJestTransformOptions?: DefaultEsmTransformOptions \| undefined) => DefaultEsmPreset` | — |
| `ts-jest` | `createDefaultEsmLegacyPreset` | `(tsJestTransformOptions?: DefaultEsmTransformOptions \| undefined) => DefaultEsmLegacyPreset` | — |
| `ts-jest` | `createJsWithTsEsmPreset` | `(tsJestTransformOptions?: JsWithTsEsmTransformOptions \| undefined) => JsWithTsEsmPreset` | — |
| `ts-jest` | `createJsWithTsEsmLegacyPreset` | `(tsJestTransformOptions?: JsWithTsEsmTransformOptions \| undefined) => JsWithTsEsmLegacyPreset` | — |
| `ts-jest` | `createJsWithBabelEsmPreset` | `(tsJestTransformOptions?: JsWithBabelEsmTransformOptions \| undefined) => JsWithBabelEsmPreset` | — |
| `ts-jest` | `createJsWithBabelEsmLegacyPreset` | `(tsJestTransformOptions?: JsWithBabelEsmTransformOptions \| undefined) => JsWithBabelEsmLegacyPreset` | — |
| `ts-jest` | `stringify` | `(input: unknown) => string` | — |
| `ts-jest` | `parse` | `(input: string) => any` | — |

## Exported Classes & Constructors

| Subpath | Class | Constructor Signature | Key Members | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `ts-jest` | `TsCompiler` | `(configSet: ConfigSet, runtimeCacheFS: StringMap) => TsCompiler` | `configSet`, `runtimeCacheFS`, `program`, `getResolvedModules`, `fixupCompilerOptionsForModuleKind`, `resolveCompatibleModuleResolution`, `isBundlerCompatibleModuleKind`, `preserveCustomConditionsIfCompatible`, `getCompiledOutput` | — |
| `ts-jest` | `TsJestCompiler` | `(configSet: ConfigSet, runtimeCacheFS: StringMap) => TsJestCompiler` | `getResolvedModules`, `getCompiledOutput` | — |
| `ts-jest` | `TsJestTransformer` | `(transformerOptions?: any) => TsJestTransformer` | `transformerOptions`, `process`, `processAsync`, `processWithTs`, `runTsJestHook`, `getCacheKey`, `getCacheKeyAsync` | — |
| `ts-jest` | `ConfigSet` | `(jestConfig: any, parentLogger?: any) => ConfigSet` | `parentLogger`, `tsJestDigest`, `logger`, `compilerModule`, `isolatedModules`, `cwd`, `rootDir`, `cacheSuffix`, `tsCacheDir`, `parsedTsConfig`, `resolvedTransformers`, `useESM`, `isTestFile`, `shouldStringifyContent`, `raiseDiagnostics` | — |
| `ts-jest` | `JsonableValue` | `(value: V) => JsonableValue<V>` | `V`, `value`, `serialized`, `valueOf`, `toString` | — |

## Exported Variables, Constants & Components

| Subpath | Export Name | Type / Value Shape | Notes |
| :--- | :--- | :--- | :--- |
| `ts-jest` | `default` | `{ createTransformer(tsJestConfig?: TsJestTransformerOptions): TsJestTransformer; }` | — |
| `ts-jest` | `LINE_FEED` | `"\n"` | — |
| `ts-jest` | `DECLARATION_TYPE_EXT` | `".d.ts"` | — |
| `ts-jest` | `JS_JSX_EXTENSIONS` | `string[]` | — |
| `ts-jest` | `TS_TSX_REGEX` | `RegExp` | — |
| `ts-jest` | `JS_JSX_REGEX` | `RegExp` | — |
| `ts-jest` | `TS_TRANSFORM_PATTERN` | `"^.+\\.tsx?$"` | — |
| `ts-jest` | `ESM_TS_TRANSFORM_PATTERN` | `"^.+\\.m?tsx?$"` | — |
| `ts-jest` | `TS_JS_TRANSFORM_PATTERN` | `"^.+\\.[tj]sx?$"` | — |
| `ts-jest` | `ESM_TS_JS_TRANSFORM_PATTERN` | `"^.+\\.m?[tj]sx?$"` | — |
| `ts-jest` | `JS_TRANSFORM_PATTERN` | `"^.+\\.jsx?$"` | — |
| `ts-jest` | `ESM_JS_TRANSFORM_PATTERN` | `"^.+\\.m?jsx?$"` | — |
| `ts-jest` | `TS_EXT_TO_TREAT_AS_ESM` | `string[]` | — |
| `ts-jest` | `JS_EXT_TO_TREAT_AS_ESM` | `string[]` | — |
| `ts-jest` | `rootLogger` | `any` | — |
| `ts-jest` | `TsJestDiagnosticCodes` | `{ readonly Generic: 151000; readonly ConfigModuleOption: 151001; readonly ModernNodeModule: 15100...` | — |

## Options, Config Variables & Exported Types

| Subpath | Type / Interface | Key Fields / Properties |
| :--- | :--- | :--- |
| `ts-jest` | `TsConfigCompilerOptionsJson` | — |
| `ts-jest` | `RawCompilerOptions` | — |
| `ts-jest` | `TTypeScript` | — |
| `ts-jest` | `BabelConfig` | Don't mark as internal because it is used in TsJestGlobalOptions which is an exposed type |
| `ts-jest` | `AstTransformer` | — |
| `ts-jest` | `ConfigCustomTransformer` | — |
| `ts-jest` | `TsJestGlobalOptions` | — |
| `ts-jest` | `ProjectConfigTsJest` | For transformers which extends `ts-jest` |
| `ts-jest` | `TransformOptionsTsJest` | — |
| `ts-jest` | `GlobalConfigTsJest` | For typings in `jest.config.ts` |
| `ts-jest` | `InitialOptionsTsJest` | — |
| `ts-jest` | `TsJestTransformerOptions` | — |
| `ts-jest` | `TsJestTransformOptions` | — |
| `ts-jest` | `JestConfigWithTsJest` | — |
| `ts-jest` | `StringMap` | — |
| `ts-jest` | `DepGraphInfo` | — |
| `ts-jest` | `TsJestCompileOptions` | — |
| `ts-jest` | `CompiledOutput` | — |
| `ts-jest` | `CompilerInstance` | — |
| `ts-jest` | `TsCompilerInstance` | — |
| `ts-jest` | `AstTransformerDesc` | — |
| `ts-jest` | `TsJestAstTransformer` | — |
| `ts-jest` | `TsJestPresets` | — |
| `ts-jest` | `DefaultTransformOptions` | — |
| `ts-jest` | `DefaultPreset` | — |
| `ts-jest` | `DefaultLegacyPreset` | — |
| `ts-jest` | `DefaultEsmTransformOptions` | — |
| `ts-jest` | `DefaultEsmPreset` | — |
| `ts-jest` | `DefaultEsmLegacyPreset` | — |
| `ts-jest` | `JsWithTsTransformOptions` | — |
| `ts-jest` | `JsWithTsPreset` | — |
| `ts-jest` | `JsWithTsLegacyPreset` | — |
| `ts-jest` | `JsWithTsEsmTransformOptions` | — |
| `ts-jest` | `JsWithTsEsmPreset` | — |
| `ts-jest` | `JsWithTsEsmLegacyPreset` | — |
| `ts-jest` | `JsWithBabelTransformerOptions` | — |
| `ts-jest` | `JsWithBabelPreset` | — |
| `ts-jest` | `JsWithBabelLegacyPreset` | — |
| `ts-jest` | `JsWithBabelEsmTransformOptions` | — |
| `ts-jest` | `JsWithBabelEsmPreset` | — |
| `ts-jest` | `JsWithBabelEsmLegacyPreset` | — |

## Deprecations & Latest Approach

The following `@deprecated` symbols/options were detected in the installed declarations:

- **`createJestPreset`** (`ts-jest`): use other functions below instead
- **`RawCompilerOptions`** (`ts-jest`): This interface will be replaced with {@link TsConfigJson.CompilerOptions } in the next major release.
- **`TsJestGlobalOptions`** (`ts-jest`): use {@link TsJestTransformerOptions} instead
- **`ProjectConfigTsJest`** (`ts-jest`): use `JestConfigWithTsJest` instead
- **`TransformOptionsTsJest`** (`ts-jest`): use `JestConfigWithTsJest` instead
- **`GlobalConfigTsJest`** (`ts-jest`): use `JestConfigWithTsJest` instead
- **`InitialOptionsTsJest`** (`ts-jest`): use `JestConfigWithTsJest` instead
- **`TsJestPresets`** (`ts-jest`): use other preset types below instead
