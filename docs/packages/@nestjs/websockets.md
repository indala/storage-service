# `@nestjs/websockets`

- **Installed Version**: `12.7.6` (`package.json` range: `^12.7.6`)
- **Dependency Type**: `dependency`
- **Description**: WebSockets for NestJS: gateways with message handlers, guards, pipes and interceptors, on Socket.IO or ws.
- **License**: `MIT`
- **Project Usage**: Imported in **2** file(s)

## Package Entrypoints & Exports

- **Main**: `./index.js`
- **Export Subpaths**: `@nestjs/websockets`, `@nestjs/websockets/package.json`, `@nestjs/websockets/internal`, `@nestjs/websockets/*.js`, `@nestjs/websockets/*`
- **Peer Dependencies**: `@nestjs/common@^12.0.0`, `@nestjs/core@^12.0.0`, `@nestjs/platform-socket.io@^12.0.0`, `reflect-metadata@^0.1.12 || ^0.2.0`, `rxjs@^7.1.0`

## Usage in This Repository

- **Imported Subpaths**: `@nestjs/websockets`
- **Files**:
  - `src/bingo/bingo.gateway.ts`
  - `src/chat/chat.gateway.ts`

### Imported Symbols Observed

| File | Subpath | Imported Clause |
| :--- | :--- | :--- |
| `src/bingo/bingo.gateway.ts` | `@nestjs/websockets` | `{ WebSocketGateway, WebSocketServer, SubscribeMessage, OnGatewayConnection, OnGatewayDisco` |
| `src/chat/chat.gateway.ts` | `@nestjs/websockets` | `{ WebSocketGateway, WebSocketServer, SubscribeMessage, OnGatewayConnection, OnGatewayDisco` |

## Exported Functions & Hooks

| Subpath | Function / Hook | Arguments & Return Signature | Notes |
| :--- | :--- | :--- | :--- |
| `@nestjs/websockets` | `ConnectedSocket` | `() => ParameterDecorator` | — |
| `@nestjs/websockets` | `WebSocketServer` | `() => PropertyDecorator` | Attaches native Web Socket Server to a given property. |
| `@nestjs/websockets` | `MessageBody` | `() => ParameterDecorator` | WebSockets message body parameter decorator. WebSockets message body parameter decorator. Example: ```typescript create(@MessageBody(new ValidationPipe()) createDto: CreateCatDto)  |
| `@nestjs/websockets` | `WebSocketGateway` | `(port?: number \| undefined) => ClassDecorator` | Decorator that marks a class as a Nest gateway that enables real-time, bidirectional and event-based communication between the browser and the server. |
| `@nestjs/websockets` | `SubscribeMessage` | `(message: T) => MethodDecorator` | Subscribes to messages that fulfils chosen pattern. |
| `@nestjs/websockets` | `Ack` | `() => ParameterDecorator` | WebSockets `ack` parameter decorator. Extracts the `ack` callback function from the arguments of a ws event. This decorator signals to the framework that the `ack` callback will be |
| `@nestjs/websockets/internal` | `mergeMapBounded` | `(project: (value: T) => ObservableInput<R>, concurrent: number, onBacklog?: ((isBacklogged: boolean) => void) \| undefined, maxWaiting?: number \| undefined, onOverflow?: (() => void) \| undefined) => OperatorFunction<T, R>` | `mergeMap(project, concurrent)` for the messages of a client, which decides how many arrive before the first one has been handled. `mergeMap()` removes each completed inner subscri |

## Exported Classes & Constructors

| Subpath | Class | Constructor Signature | Key Members | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `@nestjs/websockets` | `AbstractWsAdapter` | `(appOrHttpServer?: object \| INestApplicationContext \| undefined) => AbstractWsAdapter<TServer, TClient, TOptions>` | `TServer`, `TClient`, `TOptions`, `httpServer`, `forceCloseConnections`, `bindClientConnect`, `bindClientDisconnect`, `closeClient`, `close`, `dispose`, `create`, `createWithoutListener`, `bindMessageHandlers` | — |
| `@nestjs/websockets` | `WsException` | `(error: string \| object) => WsException` | `error`, `initMessage`, `getError` | — |
| `@nestjs/websockets` | `BaseWsExceptionFilter` | `(options?: BaseWsExceptionFilterOptions \| undefined) => BaseWsExceptionFilter<TError>` | `TError`, `options`, `catch`, `handleError`, `handleUnknownError`, `isExceptionObject`, `emitMessage`, `emitErrorPayload`, `isNativeWebSocket` | — |

## Exported Variables, Constants & Components

| Subpath | Export Name | Type / Value Shape | Notes |
| :--- | :--- | :--- | :--- |
| `@nestjs/websockets/internal` | `MESSAGE_MAPPING_METADATA` | `"websockets:message_mapping"` | — |
| `@nestjs/websockets/internal` | `MESSAGE_METADATA` | `"message"` | — |
| `@nestjs/websockets/internal` | `GATEWAY_SERVER_METADATA` | `"websockets:is_socket"` | — |
| `@nestjs/websockets/internal` | `GATEWAY_METADATA` | `"websockets:is_gateway"` | — |
| `@nestjs/websockets/internal` | `NAMESPACE_METADATA` | `"namespace"` | — |
| `@nestjs/websockets/internal` | `PORT_METADATA` | `"port"` | — |
| `@nestjs/websockets/internal` | `GATEWAY_OPTIONS` | `"websockets:gateway_options"` | — |
| `@nestjs/websockets/internal` | `PARAM_ARGS_METADATA` | `"__routeArguments__"` | — |
| `@nestjs/websockets/internal` | `CONNECTION_EVENT` | `"connection"` | — |
| `@nestjs/websockets/internal` | `DISCONNECT_EVENT` | `"disconnect"` | — |
| `@nestjs/websockets/internal` | `CLOSE_EVENT` | `"close"` | — |
| `@nestjs/websockets/internal` | `ERROR_EVENT` | `"error"` | — |
| `@nestjs/websockets/internal` | `DEFAULT_MAX_CONCURRENT_MESSAGES` | `1000` | — |

## Options, Config Variables & Exported Types

| Subpath | Type / Interface | Key Fields / Properties |
| :--- | :--- | :--- |
| `@nestjs/websockets` | `MessageMappingProperties` | — |
| `@nestjs/websockets` | `BaseWsInstance` | — |
| `@nestjs/websockets` | `ErrorPayload` | — |
| `@nestjs/websockets` | `GatewayMetadata` | External interface |
| `@nestjs/websockets` | `OnGatewayConnection` | Interface defining the method called for each client that connects to the gateway. The hook doesn't hold back the client's messages: they are handled as they arrive, even while an  |
| `@nestjs/websockets` | `OnGatewayDisconnect` | — |
| `@nestjs/websockets` | `OnGatewayInit` | Called once, when the server of the gateway has been created. The hook is not awaited: clients can connect once the application has started, even while a promise it returns is stil |
| `@nestjs/websockets` | `ServerAndEventStreamsHost` | — |
| `@nestjs/websockets` | `WebSocketServerOptions` | — |
| `@nestjs/websockets` | `WsResponse` | — |

## Deprecations & Latest Approach

- No `@deprecated` JSDoc markers were found in the scanned `.d.ts` declarations for this installed version.
