# `fastify`

- **Installed Version**: `5.12.10` (`package.json` range: `^5.12.10`)
- **Dependency Type**: `dependency`
- **Description**: Fast and low overhead web framework, for Node.js
- **License**: `MIT`
- **Homepage**: https://fastify.dev/
- **Project Usage**: Imported in **2** file(s)

## Package Entrypoints & Exports

- **Main**: `fastify.js`
- **Types**: `fastify.d.ts`

## Usage in This Repository

- **Imported Subpaths**: `fastify`
- **Files**:
  - `src/auth/api-key.guard.ts`
  - `src/storage/storage.controller.ts`

### Imported Symbols Observed

| File | Subpath | Imported Clause |
| :--- | :--- | :--- |
| `src/auth/api-key.guard.ts` | `fastify` | `{ FastifyRequest }` |
| `src/storage/storage.controller.ts` | `fastify` | `* as fastify` |

## Exported Functions & Hooks

| Subpath | Function / Hook | Arguments & Return Signature | Notes |
| :--- | :--- | :--- | :--- |
| `fastify` | `fastify` | `(opts: FastifyHttp2SecureOptions<Server, Logger>) => FastifyInstance<Server, Request, Reply, Logger, TypeProvider> & PromiseLike<F...` | — |
| `fastify` | `default` | `(opts: FastifyHttp2SecureOptions<Server, Logger>) => FastifyInstance<Server, Request, Reply, Logger, TypeProvider> & PromiseLike<F...` | — |

## Exported Classes & Constructors

| Subpath | Class | Constructor Signature | Key Members | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `fastify` | `LogController` | `(options?: LogControllerOptions \| undefined) => LogController` | `disableRequestLogging`, `requestIdLogLabel`, `isLogDisabled`, `incomingRequest`, `requestCompleted`, `defaultErrorLog`, `streamError`, `routeNotFound`, `writeHeadError`, `serializerError`, `serviceUnavailable`, `onRequestAbortError`, `replyAlreadySent`, `headersAlreadySent`, `replyThenRejection` | — |

## Exported Variables, Constants & Components

| Subpath | Export Name | Type / Value Shape | Notes |
| :--- | :--- | :--- | :--- |
| `fastify` | `errorCodes` | `FastifyErrorCodes` | — |

## Options, Config Variables & Exported Types

| Subpath | Type / Interface | Key Fields / Properties |
| :--- | :--- | :--- |
| `fastify` | `FastifyHttp2SecureOptions` | — |
| `fastify` | `FastifyHttp2Options` | — |
| `fastify` | `FastifyHttpsOptions` | — |
| `fastify` | `FastifyHttpOptions` | — |
| `fastify` | `ConnectionError` | — |
| `fastify` | `FastifyRouterOptions` | — |
| `fastify` | `FastifyServerOptions` | Options for a fastify server instance. Utilizes conditional logic on the generic server parameter to enforce certain https and http2 |
| `fastify` | `ValidationResult` | — |
| `fastify` | `FastifyRequest` | FastifyRequest is an instance of the standard http or http2 request objects. It defaults to http.IncomingMessage, and it also extends the relative request object. |
| `fastify` | `RequestGenericInterface` | — |
| `fastify` | `FastifyReply` | FastifyReply is an instance of the standard http or http2 reply types. It defaults to http.ServerResponse, and it also extends the relative reply object. |
| `fastify` | `FastifyPluginCallback` | FastifyPluginCallback Fastify allows the user to extend its functionalities with plugins. A plugin can be a set of routes, a server decorator or whatever. To activate plugins, use  |
| `fastify` | `FastifyPluginAsync` | FastifyPluginAsync Fastify allows the user to extend its functionalities with plugins. A plugin can be a set of routes, a server decorator or whatever. To activate plugins, use the |
| `fastify` | `FastifyPluginOptions` | — |
| `fastify` | `FastifyPlugin` | Generic plugin type. |
| `fastify` | `FastifyListenOptions` | — |
| `fastify` | `FastifyInstance` | Fastify server instance. Returned by the core `fastify()` method. |
| `fastify` | `PrintRoutesOptions` | — |
| `fastify` | `FastifyLoggerOptions` | Fastify Custom Logger options. |
| `fastify` | `FastifyBaseLogger` | — |
| `fastify` | `FastifyLoggerInstance` | — |
| `fastify` | `FastifyRequestContext` | Route context object. Properties defined here will be available in the route's handler |
| `fastify` | `FastifyContextConfig` | — |
| `fastify` | `FastifyReplyContext` | — |
| `fastify` | `RouteHandler` | — |
| `fastify` | `RouteHandlerMethod` | Route handler method declaration. |
| `fastify` | `RouteOptions` | Fastify route method options. |
| `fastify` | `RouteShorthandMethod` | Fastify Router Shorthand method type that is similar to the Express/Restify approach |
| `fastify` | `RouteShorthandOptions` | — |
| `fastify` | `RouteShorthandOptionsWithHandler` | Shorthand options including the handler function property |
| `fastify` | `RouteGenericInterface` | — |
| `fastify` | `FastifyRegister` | FastifyRegister Function for adding a plugin to fastify. The options are inferred from the passed in FastifyPlugin parameter. |
| `fastify` | `FastifyRegisterOptions` | — |
| `fastify` | `RegisterOptions` | — |
| `fastify` | `FastifyBodyParser` | Body parser method that operators on request body |
| `fastify` | `FastifyContentTypeParser` | Content Type Parser method that operates on request content |
| `fastify` | `AddContentTypeParser` | Natively, Fastify only supports 'application/json' and 'text/plain' content types. The default charset is utf-8. If you need to support different content types, you can use the add |
| `fastify` | `hasContentTypeParser` | Checks for a type parser of a content type |
| `fastify` | `getDefaultJsonParser` | — |
| `fastify` | `ProtoAction` | — |
| `fastify` | `ConstructorAction` | — |
| `fastify` | `FastifySchema` | Schemas in Fastify follow the JSON-Schema standard. For this reason we have opted to not ship strict schema based types. Instead we provide an example in our documentation on how t |
| `fastify` | `FastifySchemaValidationError` | — |
| `fastify` | `FastifySchemaCompiler` | Compiler for FastifySchema Type |
| `fastify` | `FastifySerializerCompiler` | — |

_Showing first 45 of 94 exported types/interfaces._

## Deprecations & Latest Approach

The following `@deprecated` symbols/options were detected in the installed declarations:

- **`ValidationResult`** (`fastify`): use {@link FastifySchemaValidationError}
- **`FastifyPlugin`** (`fastify`): union type doesn't work well with type inference in TS and is therefore deprecated in favor of explicit types. Use `FastifyPluginCallback` or `FastifyPluginAsync` instead. To activate plugins use `FastifyRegister`. https://fastify.dev/docs/latest/Reference/TypeScript/#register
- **`FastifyLoggerInstance`** (`fastify`): Use FastifyBaseLogger instead
- **`(declaration)`** (`fastify.d.ts`): /** @deprecated Use the `logController` option with `disableRequestLogging` or `isLogDisabled` override instead. Will be removed in `fastify@6`. */ disableRequestLogging?: boolean \| ((req: FastifyRequest) => boolean), lo
- **`(declaration)`** (`fastify.d.ts`): /** @deprecated Use the `logController` option with `requestIdLogLabel` instead. Will be removed in `fastify@6`. */ requestIdLogLabel?: string; useSemicolonDelimiter?: boolean,
- **`(declaration)`** (`fastify.d.ts`): * @deprecated use {@link FastifySchemaValidationError} */ export type ValidationResult = FastifySchemaValidationError
- **`(declaration)`** (`types/context.d.ts`): * @deprecated Use Request#routeOptions#config or Request#routeOptions#schema instead */ config: FastifyContextConfig & FastifyRouteConfig & ContextConfig;
- **`(declaration)`** (`types/context.d.ts`): * @deprecated Use Reply#routeOptions#config or Reply#routeOptions#schema instead */ config: FastifyContextConfig & FastifyRouteConfig & ContextConfig;
- **`(declaration)`** (`types/logger.d.ts`): * @deprecated Use FastifyBaseLogger instead */ export type FastifyLoggerInstance = FastifyBaseLogger
- **`(declaration)`** (`types/plugin.d.ts`): * @deprecated union type doesn't work well with type inference in TS and is therefore deprecated in favor of explicit types. Use `FastifyPluginCallback` or `FastifyPluginAsync` instead. To activate * plugins use `Fastify
- **`(declaration)`** (`types/request.d.ts`): * @deprecated Use `raw` property */ readonly req: RawRequest & RouteGeneric['Headers']; // this enables the developer to extend the existing http(s\|2) headers list
