# `@nestjs/schematics`

- **Installed Version**: `12.1.0` (`package.json` range: `^12.1.0`)
- **Dependency Type**: `devDependency`
- **Description**: The generators behind the Nest CLI: scaffold NestJS applications, libraries, modules, controllers, services and CRUD resources.
- **License**: `MIT`
- **Homepage**: https://github.com/nestjs/schematics#readme
- **Project Usage**: Not directly imported in `src/` (CLI, config, peer, or unused)

## Package Entrypoints & Exports

- **Main**: `dist/index.js`
- **Peer Dependencies**: `prettier@^3.0.0`

## Exported Functions & Hooks

| Subpath | Function / Hook | Arguments & Return Signature | Notes |
| :--- | :--- | :--- | :--- |
| `@nestjs/schematics` | `formatFiles` | `(paths?: any[] \| undefined) => Rule` | — |
| `@nestjs/schematics` | `moduleNotFoundWarning` | `(name: string) => string` | — |
| `@nestjs/schematics` | `isEsmProject` | `(host: Tree) => boolean` | — |
| `@nestjs/schematics` | `isInRootDirectory` | `(host: Tree, extraFiles?: string[] \| undefined) => boolean` | — |
| `@nestjs/schematics` | `mergeSourceRoot` | `(options: T) => Rule` | — |
| `@nestjs/schematics` | `normalizeToKebabOrSnakeCase` | `(str: string) => string` | — |
| `@nestjs/schematics` | `createModuleNameMapper` | `(packageKey: string, packageRoot: string) => Record<string, string>` | — |
| `@nestjs/schematics` | `inPlaceSortByKeys` | `(object: Record<string, any>) => Record<string, any>` | — |
| `@nestjs/schematics` | `findNestCliConfigPath` | `(tree: Tree) => string \| undefined` | — |
| `@nestjs/schematics` | `warnAboutLegacyNestCliConfig` | `(tree: Tree, context: SchematicContext) => void` | — |
| `@nestjs/schematics` | `readJsonFile` | `(tree: Tree, path: string) => T \| null` | — |

## Exported Classes & Constructors

| Subpath | Class | Constructor Signature | Key Members | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `@nestjs/schematics` | `MetadataManager` | `(content: string, path?: string \| undefined) => MetadataManager` | `content`, `path`, `insert`, `findFirstDecoratorMetadata`, `insertMetadataToEmptyModuleDecorator`, `insertNewMetadataToDecorator`, `insertSymbolToMetadata`, `mergeSymbolAndExpr`, `addBlankLines` | — |
| `@nestjs/schematics` | `ModuleImportDeclarator` | `(solver?: PathSolver \| undefined) => ModuleImportDeclarator` | `solver`, `declare`, `findImportsEndpoint`, `buildLineToInsert`, `computeRelativePath` | — |
| `@nestjs/schematics` | `ModuleMetadataDeclarator` | `() => ModuleMetadataDeclarator` | `declare` | — |
| `@nestjs/schematics` | `ModuleDeclarator` | `(imports?: ModuleImportDeclarator \| undefined, metadata?: ModuleMetadataDeclarator \| undefined) => ModuleDeclarator` | `imports`, `metadata`, `declare`, `computeSymbol` | — |
| `@nestjs/schematics` | `ModuleFinder` | `(tree: Tree) => ModuleFinder` | `tree`, `find`, `findIn`, `findEntryFileDeclaringModule` | — |
| `@nestjs/schematics` | `NameParser` | `() => NameParser` | `parse` | — |
| `@nestjs/schematics` | `PathSolver` | `() => PathSolver` | `relative` | — |

## Exported Variables, Constants & Components

| Subpath | Export Name | Type / Value Shape | Notes |
| :--- | :--- | :--- | :--- |
| `@nestjs/schematics` | `NEST_CLI_CONFIG_FILES` | `string[]` | — |
| `@nestjs/schematics` | `DEFAULT_AUTHOR` | `""` | — |
| `@nestjs/schematics` | `DEFAULT_DESCRIPTION` | `""` | — |
| `@nestjs/schematics` | `DEFAULT_LANGUAGE` | `"ts"` | — |
| `@nestjs/schematics` | `DEFAULT_VERSION` | `"0.0.1"` | — |
| `@nestjs/schematics` | `DEFAULT_PATH_NAME` | `"src"` | — |
| `@nestjs/schematics` | `DEFAULT_LIB_PATH` | `"libs"` | — |
| `@nestjs/schematics` | `DEFAULT_APPS_PATH` | `"apps"` | — |
| `@nestjs/schematics` | `DEFAULT_APP_NAME` | `"app"` | — |
| `@nestjs/schematics` | `DEFAULT_DIR_ENTRY_APP` | `"main"` | — |
| `@nestjs/schematics` | `TEST_ENV` | `"test"` | — |
| `@nestjs/schematics` | `PROJECT_TYPE` | `{ LIBRARY: string; APPLICATION: string; }` | — |

## Options, Config Variables & Exported Types

| Subpath | Type / Interface | Key Fields / Properties |
| :--- | :--- | :--- |
| `@nestjs/schematics` | `DeclarationOptions` | — |
| `@nestjs/schematics` | `FindOptions` | — |
| `@nestjs/schematics` | `ParseOptions` | — |
| `@nestjs/schematics` | `Location` | — |

## Deprecations & Latest Approach

- No `@deprecated` JSDoc markers were found in the scanned `.d.ts` declarations for this installed version.
