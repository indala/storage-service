# `socket.io`

- **Installed Version**: `4.8.4` (`package.json` range: `^4.8.4`)
- **Dependency Type**: `dependency`
- **Description**: node.js realtime framework server
- **License**: `MIT`
- **Homepage**: https://github.com/socketio/socket.io/tree/main/packages/socket.io#readme
- **Project Usage**: Imported in **2** file(s)

## Package Entrypoints & Exports

- **Main**: `./dist/index.js`
- **Types**: `./dist/index.d.ts`
- **Export Subpaths**: `socket.io`, `socket.io/package.json`

## Usage in This Repository

- **Imported Subpaths**: `socket.io`
- **Files**:
  - `src/bingo/bingo.gateway.ts`
  - `src/chat/chat.gateway.ts`

### Imported Symbols Observed

| File | Subpath | Imported Clause |
| :--- | :--- | :--- |
| `src/bingo/bingo.gateway.ts` | `socket.io` | `{ Server, Socket }` |
| `src/chat/chat.gateway.ts` | `socket.io` | `{ Server, Socket }` |

## Exported Functions & Hooks

_No standalone TypeScript function exports detected at top-level declaration entrypoints (may be CSS, CLI, `@types/*`, default/namespace export, or CJS-only package)._

## Exported Classes & Constructors

| Subpath | Class | Constructor Signature | Key Members | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `socket.io` | `Server` | `(opts?: Partial<ServerOptions> \| undefined) => Server<ListenEvents, EmitEvents, ServerSideEvents, SocketData>` | `ListenEvents`, `EmitEvents`, `ServerSideEvents`, `SocketData`, `sockets`, `engine`, `httpServer`, `encoder`, `parentNsps`, `parentNamespacesFromRegExp`, `opts`, `eio`, `serveClient`, `path`, `connectTimeout` | Represents a Socket.IO server. |
| `socket.io` | `Socket` | `(nsp: Namespace<ListenEvents, EmitEvents, ServerSideEvents, any>, client: Client<ListenEvents, EmitEvents, ServerSideEvents, any>, auth: Record<string, unknown>, previousSession?: any) => Socket<ListenEvents, EmitEvents, ServerSideEvents, SocketData>` | `ListenEvents`, `EmitEvents`, `ServerSideEvents`, `SocketData`, `nsp`, `client`, `id`, `recovered`, `handshake`, `data`, `connected`, `pid`, `server`, `adapter`, `acks` | This is the main object for interacting with a client. A Socket belongs to a given {@link Namespace} and uses an underlying {@link Client} to communicate. Within each {@link Namesp |
| `socket.io` | `Namespace` | `(server: Server<ListenEvents, EmitEvents, ServerSideEvents, SocketData>, name: string) => Namespace<ListenEvents, EmitEvents, ServerSideEvents, SocketData>` | `ListenEvents`, `EmitEvents`, `ServerSideEvents`, `SocketData`, `name`, `sockets`, `adapter`, `server`, `use`, `run`, `to`, `in`, `except`, `emit`, `send` | A Namespace is a communication channel that allows you to split the logic of your application over a single shared connection. Each namespace has its own: - event handlers ``` io.o |
| `socket.io` | `BroadcastOperator` | `(adapter: Adapter, rooms?: Set<Room> \| undefined, exceptRooms?: Set<Room> \| undefined, flags?: any) => BroadcastOperator<EmitEvents, SocketData>` | `EmitEvents`, `SocketData`, `adapter`, `rooms`, `exceptRooms`, `flags`, `to`, `in`, `except`, `compress`, `volatile`, `local`, `timeout`, `emit`, `emitWithAck` | — |
| `socket.io` | `RemoteSocket` | `(adapter: Adapter, details: SocketDetails<SocketData>) => RemoteSocket<EmitEvents, SocketData>` | `EmitEvents`, `SocketData`, `id`, `handshake`, `rooms`, `data`, `operator`, `timeout`, `emit`, `join`, `leave`, `disconnect` | Expose of subset of the attributes and methods of the Socket class |

## Options, Config Variables & Exported Types

| Subpath | Type / Interface | Key Fields / Properties |
| :--- | :--- | :--- |
| `socket.io` | `DisconnectReason` | — |
| `socket.io` | `ServerOptions` | — |
| `socket.io` | `DefaultEventsMap` | The default events map, used if no EventsMap is given. Using this EventsMap is equivalent to accepting all event names, and any data. |
| `socket.io` | `ExtendedError` | — |
| `socket.io` | `Event` | `[eventName, ...args]` |

## Deprecations & Latest Approach

The following `@deprecated` symbols/options were detected in the installed declarations:

- **`Server.allSockets`** (`socket.io`): this method will be removed in the next major release, please use {@link Server#serverSideEmit } or {@link Server#fetchSockets } instead.
- **`Namespace.allSockets`** (`socket.io`): this method will be removed in the next major release, please use {@link Namespace#serverSideEmit } or {@link Namespace#fetchSockets } instead.
- **`BroadcastOperator.allSockets`** (`socket.io`): this method will be removed in the next major release, please use {@link Server#serverSideEmit } or {@link fetchSockets} instead.
