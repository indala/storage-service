# `@nestjs/config`

- **Installed Version**: `12.1.2` (`package.json` range: `^12.1.2`)
- **Dependency Type**: `dependency`
- **Description**: Configuration for NestJS: load .env files and custom configuration, validate it at startup, and read it through an injectable ConfigService.
- **License**: `MIT`
- **Project Usage**: Imported in **14** file(s)

## Package Entrypoints & Exports

- **Main**: `./dist/index.js`
- **Types**: `./dist/index.d.ts`
- **Export Subpaths**: `@nestjs/config`, `@nestjs/config/package.json`
- **Peer Dependencies**: `@nestjs/common@^11.0.0 || ^12.0.0`, `rxjs@^7.1.0`

## Usage in This Repository

- **Imported Subpaths**: `@nestjs/config`
- **Files**:
  - `src/app.controller.ts`
  - `src/app.module.ts`
  - `src/auth/api-key.guard.ts`
  - `src/bingo/bingo.gateway.ts`
  - `src/chat/chat.gateway.ts`
  - `src/main.ts`
  - `src/process/grobid/grobid.service.ts`
  - `src/process/grobid/regex-reference.service.spec.ts`
  - `src/process/grobid/regex-reference.service.ts`
  - `src/process/process.module.ts`
  - `src/process/process.service.ts`
  - `src/storage/storage.module.ts`
  - `src/storage/storage.service.spec.ts`
  - `src/storage/storage.service.ts`

### Imported Symbols Observed

| File | Subpath | Imported Clause |
| :--- | :--- | :--- |
| `src/app.controller.ts` | `@nestjs/config` | `{ ConfigService }` |
| `src/app.module.ts` | `@nestjs/config` | `{ ConfigModule }` |
| `src/auth/api-key.guard.ts` | `@nestjs/config` | `{ ConfigService }` |
| `src/bingo/bingo.gateway.ts` | `@nestjs/config` | `{ ConfigService }` |
| `src/chat/chat.gateway.ts` | `@nestjs/config` | `{ ConfigService }` |
| `src/main.ts` | `@nestjs/config` | `{ ConfigService }` |
| `src/process/grobid/grobid.service.ts` | `@nestjs/config` | `{ ConfigService }` |
| `src/process/grobid/regex-reference.service.spec.ts` | `@nestjs/config` | `{ ConfigService }` |
| `src/process/grobid/regex-reference.service.ts` | `@nestjs/config` | `{ ConfigService }` |
| `src/process/process.module.ts` | `@nestjs/config` | `{ ConfigModule }` |
| `src/process/process.service.ts` | `@nestjs/config` | `{ ConfigService }` |
| `src/storage/storage.module.ts` | `@nestjs/config` | `{ ConfigModule }` |
| `src/storage/storage.service.spec.ts` | `@nestjs/config` | `{ ConfigService }` |
| `src/storage/storage.service.ts` | `@nestjs/config` | `{ ConfigService }` |

## Exported Functions & Hooks

| Subpath | Function / Hook | Arguments & Return Signature | Notes |
| :--- | :--- | :--- | :--- |
| `@nestjs/config` | `registerAs` | `(token: string \| symbol, configFactory: TFactory) => TFactory & ConfigFactoryKeyHost<ReturnType<TFactory>>` | — |
| `@nestjs/config` | `getConfigToken` | `(token: string \| symbol) => string` | — |
| `@nestjs/config` | `getDefaultParser` | `() => Parser` | — |

## Exported Classes & Constructors

| Subpath | Class | Constructor Signature | Key Members | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `@nestjs/config` | `ConditionalModule` | `() => ConditionalModule` | — | — |
| `@nestjs/config` | `ConfigModule` | `() => ConfigModule` | — | — |
| `@nestjs/config` | `ConfigService` | `(internalConfig?: Record<string \| symbol, any> \| undefined) => ConfigService<K, WasValidated>` | `K`, `WasValidated`, `internalConfig`, `isCacheEnabled`, `skipProcessEnv`, `cache`, `envFilePaths`, `envFileConfig`, `envSources`, `loadedEnv`, `explicitlySetKeys`, `parser`, `changes$`, `get`, `getOrThrow` | — |

## Options, Config Variables & Exported Types

| Subpath | Type / Interface | Key Fields / Properties |
| :--- | :--- | :--- |
| `@nestjs/config` | `ConfigGetOptions` | — |
| `@nestjs/config` | `ConfigObject` | — |
| `@nestjs/config` | `ConfigType` | — |
| `@nestjs/config` | `NoInferType` | — |
| `@nestjs/config` | `PathImpl` | — |
| `@nestjs/config` | `PathImpl2` | — |
| `@nestjs/config` | `Path` | — |
| `@nestjs/config` | `PathValue` | — |
| `@nestjs/config` | `Parser` | — |
| `@nestjs/config` | `ConfigFactoryKeyHost` | — |
| `@nestjs/config` | `ConfigChangeEvent` | Represents a change in the configuration object. Dispatched when one updates the configuration object through the `ConfigService#set` method. |
| `@nestjs/config` | `ConfigFactory` | — |
| `@nestjs/config` | `ConfigModuleOptions` | — |

## Deprecations & Latest Approach

The following `@deprecated` symbols/options were detected in the installed declarations:

- **`ConfigService.setEnvFilePaths`** (`@nestjs/config`): `ConfigModule.forRoot()` passes the variables it loaded instead.
- **`ConfigService.setParser`** (`@nestjs/config`): `ConfigModule.forRoot()` passes the variables it loaded instead.
