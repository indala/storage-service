# `@nestjs/testing`

- **Installed Version**: `12.7.6` (`package.json` range: `^12.7.6`)
- **Dependency Type**: `devDependency`
- **Description**: Testing for NestJS: build a test module, replace providers with mocks, and run end-to-end tests against a real application.
- **License**: `MIT`
- **Homepage**: https://nestjs.com
- **Project Usage**: Not directly imported in `src/` (CLI, config, peer, or unused)

## Package Entrypoints & Exports

- **Main**: `./index.js`
- **Export Subpaths**: `@nestjs/testing`, `@nestjs/testing/package.json`, `@nestjs/testing/*.js`, `@nestjs/testing/*`
- **Peer Dependencies**: `@nestjs/common@^12.0.0`, `@nestjs/core@^12.0.0`, `@nestjs/microservices@^12.0.0`, `@nestjs/platform-express@^12.0.0`

## Exported Functions & Hooks

_No standalone TypeScript function exports detected at top-level declaration entrypoints (may be CSS, CLI, `@types/*`, default/namespace export, or CJS-only package)._

## Exported Classes & Constructors

| Subpath | Class | Constructor Signature | Key Members | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `@nestjs/testing` | `CapturingLogger` | `(options?: CapturingLoggerOptions \| undefined) => CapturingLogger` | `captured`, `shouldPrint`, `entries`, `log`, `error`, `warn`, `debug`, `verbose`, `fatal`, `filter`, `find`, `assertLogged`, `assertNotLogged`, `clear`, `capture` | A logger for tests that records every log call with its structured data, so that tests can assert on it. Pass it to `setLogger()` of the testing module builder, or to `app.useLogge |
| `@nestjs/testing` | `Test` | `() => Test` | — | — |
| `@nestjs/testing` | `TestingModule` | `(container: NestContainer, graphInspector: GraphInspector, contextModule: Module, applicationConfig: ApplicationConfig, scope?: Type<any>[] \| undefined) => TestingModule` | `applicationConfig`, `graphInspector`, `preloadLazyPackages`, `isHttpServer`, `createNestApplication`, `createNestMicroservice`, `withModuleInstrument`, `createHttpAdapter`, `applyLogger`, `createAdapterProxy` | — |
| `@nestjs/testing` | `TestingModuleBuilder` | `(metadataScanner: MetadataScanner, metadata: ModuleMetadata, options?: TestingModuleOptions \| undefined) => TestingModuleBuilder` | `metadataScanner`, `applicationConfig`, `container`, `providerOverloadsMap`, `injectableOverloadsMap`, `moduleOverloadsMap`, `module`, `testingLogger`, `mocker`, `setLogger`, `overridePipe`, `useMocker`, `overrideFilter`, `overrideGuard`, `overrideInterceptor` | — |

## Options, Config Variables & Exported Types

| Subpath | Type / Interface | Key Fields / Properties |
| :--- | :--- | :--- |
| `@nestjs/testing` | `MockFactory` | — |
| `@nestjs/testing` | `OverrideByFactoryOptions` | — |
| `@nestjs/testing` | `OverrideBy` | — |
| `@nestjs/testing` | `CapturedLog` | A log call recorded by `CapturingLogger`. |
| `@nestjs/testing` | `CapturedLogFilter` | Criteria for `CapturingLogger` queries. Every criterion that is set must match. |
| `@nestjs/testing` | `CapturedLogMatcher` | — |
| `@nestjs/testing` | `CapturingLoggerOptions` | — |
| `@nestjs/testing` | `TestingModuleOptions` | — |

## Deprecations & Latest Approach

- No `@deprecated` JSDoc markers were found in the scanned `.d.ts` declarations for this installed version.
