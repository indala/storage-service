# `@nestjs/platform-socket.io`

- **Installed Version**: `12.7.6` (`package.json` range: `^12.7.6`)
- **Dependency Type**: `dependency`
- **Description**: Socket.IO adapter for NestJS gateways: realtime WebSocket apps with rooms, namespaces and reconnection.
- **License**: `MIT`
- **Homepage**: https://nestjs.com
- **Project Usage**: Not directly imported in `src/` (CLI, config, peer, or unused)

## Package Entrypoints & Exports

- **Main**: `./index.js`
- **Export Subpaths**: `@nestjs/platform-socket.io`, `@nestjs/platform-socket.io/package.json`, `@nestjs/platform-socket.io/*.js`, `@nestjs/platform-socket.io/*`
- **Peer Dependencies**: `@nestjs/common@^12.0.0`, `@nestjs/websockets@^12.0.0`, `rxjs@^7.1.0`

## Exported Functions & Hooks

_No standalone TypeScript function exports detected at top-level declaration entrypoints (may be CSS, CLI, `@types/*`, default/namespace export, or CJS-only package)._

## Exported Classes & Constructors

| Subpath | Class | Constructor Signature | Key Members | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `@nestjs/platform-socket.io` | `IoAdapter` | `(appOrHttpServer?: object \| INestApplicationContext \| undefined, options?: IoAdapterOptions \| undefined) => IoAdapter` | `logger`, `maxConcurrentMessages`, `maxWaitingMessages`, `disconnectMap`, `create`, `createWithoutListener`, `createIOServer`, `ensurePathDoesNotNest`, `releasePath`, `guardAllowRequest`, `guardCors`, `bindMessageHandlers`, `disconnectOverflowingClient`, `disconnectClient`, `mapPayload` | — |

## Deprecations & Latest Approach

- No `@deprecated` JSDoc markers were found in the scanned `.d.ts` declarations for this installed version.
