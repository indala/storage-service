# `@fastify/multipart`

- **Installed Version**: `10.1.10` (`package.json` range: `^10.1.10`)
- **Dependency Type**: `dependency`
- **Description**: Multipart plugin for Fastify
- **License**: `MIT`
- **Homepage**: https://github.com/fastify/fastify-multipart#readme
- **Project Usage**: Imported in **1** file(s)

## Package Entrypoints & Exports

- **Main**: `index.js`
- **Types**: `types/index.d.ts`

## Usage in This Repository

- **Imported Subpaths**: `@fastify/multipart`
- **Files**:
  - `src/main.ts`

### Imported Symbols Observed

| File | Subpath | Imported Clause |
| :--- | :--- | :--- |
| `src/main.ts` | `@fastify/multipart` | `fastifyMultipart` |

## Exported Functions & Hooks

| Subpath | Function / Hook | Arguments & Return Signature | Notes |
| :--- | :--- | :--- | :--- |
| `@fastify/multipart` | `ajvFilePlugin` | `(ajv: Ajv) => Ajv` | Adds a new type `isFile` to help |
| `@fastify/multipart` | `fastifyMultipart` | `(instance: FastifyInstance<RawServerDefault, IncomingMessage, ServerResponse<IncomingMessage>, Fas..., opts: FastifyMultipartBaseOptions \| FastifyMultipartOptions \| FastifyMultipartAttachFieldsToB..., done: (err?: Error \| undefined) => void) => void` | — |
| `@fastify/multipart` | `default` | `(instance: FastifyInstance<RawServerDefault, IncomingMessage, ServerResponse<IncomingMessage>, Fas..., opts: FastifyMultipartBaseOptions \| FastifyMultipartOptions \| FastifyMultipartAttachFieldsToB..., done: (err?: Error \| undefined) => void) => void` | — |

## Options, Config Variables & Exported Types

| Subpath | Type / Interface | Key Fields / Properties |
| :--- | :--- | :--- |
| `@fastify/multipart` | `SavedMultipartFile` | — |
| `@fastify/multipart` | `SavedMultipartFilesResult` | — |
| `@fastify/multipart` | `Multipart` | — |
| `@fastify/multipart` | `MultipartFile` | — |
| `@fastify/multipart` | `MultipartValue` | — |
| `@fastify/multipart` | `MultipartFields` | — |
| `@fastify/multipart` | `FastifyMultipartBaseOptions` | — |
| `@fastify/multipart` | `FastifyMultipartOptions` | — |
| `@fastify/multipart` | `FastifyMultipartAttachFieldsToBodyOptions` | — |

## Deprecations & Latest Approach

- No `@deprecated` JSDoc markers were found in the scanned `.d.ts` declarations for this installed version.
