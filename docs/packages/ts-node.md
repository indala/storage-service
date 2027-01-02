# `ts-node`

- **Installed Version**: `10.9.2` (`package.json` range: `^10.9.2`)
- **Dependency Type**: `devDependency`
- **Description**: TypeScript execution environment and REPL for node.js, with source map support
- **License**: `MIT`
- **Homepage**: https://typestrong.org/ts-node
- **Project Usage**: Not directly imported in `src/` (CLI, config, peer, or unused)

## Package Entrypoints & Exports

- **Main**: `dist/index.js`
- **Types**: `dist/index.d.ts`
- **CLI Binaries**: `ts-node` (`dist/bin.js`), `ts-node-cwd` (`dist/bin-cwd.js`), `ts-node-esm` (`dist/bin-esm.js`), `ts-node-script` (`dist/bin-script.js`), `ts-node-transpile-only` (`dist/bin-transpile.js`), `ts-script` (`dist/bin-script-deprecated.js`)
- **Export Subpaths**: `ts-node`, `ts-node/package`, `ts-node/package.json`, `ts-node/dist/bin`, `ts-node/dist/bin.js`, `ts-node/dist/bin-transpile`, `ts-node/dist/bin-transpile.js`, `ts-node/dist/bin-script`, `ts-node/dist/bin-script.js`, `ts-node/dist/bin-cwd`, `ts-node/dist/bin-cwd.js`, `ts-node/dist/bin-esm`, `ts-node/dist/bin-esm.js`, `ts-node/register`, `ts-node/register/files`, `ts-node/register/transpile-only`, `ts-node/register/type-check`, `ts-node/esm`, `ts-node/esm.mjs`, `ts-node/esm/transpile-only`
- **Peer Dependencies**: `@swc/core@>=1.2.50`, `@swc/wasm@>=1.2.50`, `@types/node@*`, `typescript@>=2.7`

## Exported Functions & Hooks

| Subpath | Function / Hook | Arguments & Return Signature | Notes |
| :--- | :--- | :--- | :--- |
| `ts-node` | `register` | `(opts?: RegisterOptions \| undefined) => Service` | Create a new TypeScript compiler instance and register it onto node.js Register TypeScript compiler instance onto node.js |
| `ts-node` | `create` | `(rawOptions?: CreateOptions \| undefined) => Service` | Create TypeScript compiler instance. |
| `ts-node` | `createRepl` | `(options?: CreateReplOptions \| undefined) => ReplService` | Create a ts-node REPL instance. Pay close attention to the example below. Today, the API requires a few lines of boilerplate to correctly bind the `ReplService` to the ts-node `Ser |
| `ts-node` | `createEsmHooks` | `(tsNodeService: Service) => NodeLoaderHooksAPI1 \| NodeLoaderHooksAPI2` | Create an implementation of node's ESM loader hooks. This may be useful if you want to wrap or compose the loader hooks to add additional functionality or combine with another load |
| `ts-node/dist/bin` | `main` | `(argv?: string[] \| undefined, entrypointArgs?: Record<string, any> \| undefined) => void` | Main `bin` functionality. This file is split into a chain of functions (phases), each one adding to a shared state object. This is done so that the next function can either be invo |
| `ts-node/dist/bin.js` | `main` | `(argv?: string[] \| undefined, entrypointArgs?: Record<string, any> \| undefined) => void` | Main `bin` functionality. This file is split into a chain of functions (phases), each one adding to a shared state object. This is done so that the next function can either be invo |

## Exported Classes & Constructors

| Subpath | Class | Constructor Signature | Key Members | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `ts-node` | `TSError` | `(diagnosticText: string, diagnosticCodes: number[], diagnostics?: readonly Diagnostic[] \| undefined) => TSError` | `diagnosticCodes`, `name`, `diagnosticText`, `diagnostics` | TypeScript diagnostics error. |

## Exported Variables, Constants & Components

| Subpath | Export Name | Type / Value Shape | Notes |
| :--- | :--- | :--- | :--- |
| `ts-node` | `REGISTER_INSTANCE` | `typeof REGISTER_INSTANCE` | Registered `ts-node` instance information. |
| `ts-node` | `VERSION` | `any` | Export the current version. |

## Options, Config Variables & Exported Types

| Subpath | Type / Interface | Key Fields / Properties |
| :--- | :--- | :--- |
| `ts-node` | `TSCommon` | Common TypeScript interfaces between versions. We endeavour to write ts-node's own code against these types instead of against `import "typescript"`, though we are not yet doing th |
| `ts-node` | `CreateReplOptions` | — |
| `ts-node` | `ReplService` | — |
| `ts-node` | `EvalAwarePartialHost` | Filesystem host functions which are aware of the "virtual" `[eval].ts`, `<repl>`, or `[stdin].ts` file used to compile REPL inputs. Must be passed to `create()` to create a ts-node |
| `ts-node` | `TranspilerModule` | Third-party transpilers are implemented as a CommonJS module with a named export "create" |
| `ts-node` | `TranspilerFactory` | Called by ts-node to create a custom transpiler. |
| `ts-node` | `CreateTranspilerOptions` | — |
| `ts-node` | `TranspileOutput` | — |
| `ts-node` | `TranspileOptions` | — |
| `ts-node` | `Transpiler` | — |
| `ts-node` | `NodeLoaderHooksAPI1` | — |
| `ts-node` | `NodeLoaderHooksAPI2` | — |
| `ts-node` | `NodeLoaderHooksFormat` | — |
| `ts-node` | `CreateOptions` | Options for creating a new TypeScript compiler instance. |
| `ts-node` | `ModuleTypes` | — |
| `ts-node` | `ModuleTypeOverride` | — |
| `ts-node` | `RegisterOptions` | Options for registering a TypeScript compiler instance globally. |
| `ts-node` | `ExperimentalSpecifierResolution` | — |
| `ts-node` | `TsConfigOptions` | Must be an interface to support `typescript-json-schema`. |
| `ts-node` | `TypeInfo` | Information retrieved from type info check. |
| `ts-node` | `Service` | Primary ts-node service, which wraps the TypeScript API and can compile TypeScript to JavaScript |
| `ts-node` | `Register` | Re-export of `Service` interface for backwards-compatibility |
| `ts-node` | `NodeModuleEmitKind` | When using `module: nodenext` or `module: node12`, there are two possible styles of emit depending in file extension or package.json "type": - CommonJS with dynamic imports preserv |

## Deprecations & Latest Approach

The following `@deprecated` symbols/options were detected in the installed declarations:

- **`Register`** (`ts-node`): use `Service` instead
