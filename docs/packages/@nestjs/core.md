# `@nestjs/core`

- **Installed Version**: `12.7.6` (`package.json` range: `^12.7.6`)
- **Dependency Type**: `dependency`
- **Description**: The core of NestJS, a TypeScript framework for Node.js backends: modules, dependency injection and the request pipeline, on Express, Fastify or node:http.
- **License**: `MIT`
- **Homepage**: https://nestjs.com
- **Project Usage**: Imported in **1** file(s)

## Package Entrypoints & Exports

- **Main**: `./index.js`
- **Export Subpaths**: `@nestjs/core`, `@nestjs/core/package.json`, `@nestjs/core/internal`, `@nestjs/core/*.js`, `@nestjs/core/*`
- **Peer Dependencies**: `@nestjs/common@^12.0.0`, `@nestjs/microservices@^12.0.0`, `@nestjs/platform-express@^12.0.0`, `@nestjs/websockets@^12.0.0`, `reflect-metadata@^0.1.12 || ^0.2.0`, `rxjs@^7.1.0`

## Usage in This Repository

- **Imported Subpaths**: `@nestjs/core`
- **Files**:
  - `src/main.ts`

### Imported Symbols Observed

| File | Subpath | Imported Clause |
| :--- | :--- | :--- |
| `src/main.ts` | `@nestjs/core` | `{ NestFactory }` |

## Exported Functions & Hooks

| Subpath | Function / Hook | Arguments & Return Signature | Notes |
| :--- | :--- | :--- | :--- |
| `@nestjs/core` | `createContextId` | `() => ContextId` | — |
| `@nestjs/core` | `repl` | `(module: Type<any> \| DynamicModule, replOptions?: any) => Promise<any>` | — |
| `@nestjs/core/internal` | `loadAdapter` | `(defaultPlatform: string, transport: string, loaderFn?: Function \| undefined) => Promise<any>` | — |
| `@nestjs/core/internal` | `optionalRequire` | `(packageName: string, loaderFn?: Function \| undefined) => Promise<any>` | — |
| `@nestjs/core/internal` | `makeSafeInstanceDecorator` | `(decorator: InstanceDecorator) => InstanceDecorator` | Wraps an `instrument.instanceDecorator` so that a decorator throwing on a given instance (e.g. when inspecting a Proxy whose traps throw outside of their intended context, such as  |
| `@nestjs/core/internal` | `isRejectedByPipes` | `(request: unknown) => boolean` | Whether the pipes of `request` rejected it, so its route handler did not run. An interceptor can then release what it prepared for the handler, e.g. the files an upload interceptor |

## Exported Classes & Constructors

| Subpath | Class | Constructor Signature | Key Members | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `@nestjs/core` | `AbstractHttpAdapter` | `(instance?: any) => AbstractHttpAdapter<TServer, TRequest, TResponse, TApplication>` | `TServer`, `TRequest`, `TResponse`, `TApplication`, `instance`, `httpServer`, `onRouteTriggered`, `cookieSigner`, `init`, `use`, `get`, `post`, `head`, `delete`, `put` | Base class for HTTP platform adapters (see `ExpressAdapter` and `FastifyAdapter` for reference implementations). It implements the {@link HttpServer} contract that the Nest core re |
| `@nestjs/core` | `ApplicationConfig` | `(ioAdapter?: WebSocketAdapter<any, any, any> \| null \| undefined) => ApplicationConfig` | `ioAdapter`, `globalPrefix`, `globalPrefixOptions`, `globalPipes`, `globalFilters`, `globalInterceptors`, `globalGuards`, `globalPreRequestHooks`, `versioningOptions`, `routeConflictPolicy`, `routeResolutionStrategy`, `cookieSigner`, `globalRequestPipes`, `globalRequestFilters`, `globalRequestInterceptors` | — |
| `@nestjs/core` | `DiscoveryModule` | `() => DiscoveryModule` | — | — |
| `@nestjs/core` | `DiscoveryService` | `(modulesContainer: ModulesContainer) => DiscoveryService` | `modulesContainer`, `getProviders`, `getControllers`, `getMetadataByDecorator`, `getModules`, `filterByModules`, `includeWhitelisted` | — |
| `@nestjs/core` | `BaseExceptionFilter` | `(applicationRef?: HttpServer<any, any, any> \| undefined) => BaseExceptionFilter<T>` | `T`, `applicationRef`, `httpAdapterHost`, `catch`, `handleUnknownError`, `abortResponse`, `isExceptionObject`, `isHttpError`, `getHttpErrorMessage` | — |
| `@nestjs/core` | `ContextIdFactory` | `() => ContextIdFactory` | — | — |
| `@nestjs/core` | `ExternalContextCreator` | `(guardsContextCreator: GuardsContextCreator, guardsConsumer: GuardsConsumer, interceptorsContextCreator: InterceptorsContextCreator, interceptorsConsumer: InterceptorsConsumer, modulesContainer: ModulesContainer, pipesContextCreator: PipesContextCreator, pipesConsumer: PipesConsumer, filtersContextCreator: ExternalExceptionFilterContext) => ExternalContextCreator` | `guardsContextCreator`, `guardsConsumer`, `interceptorsContextCreator`, `interceptorsConsumer`, `modulesContainer`, `pipesContextCreator`, `pipesConsumer`, `filtersContextCreator`, `contextUtils`, `externalErrorProxy`, `handlerMetadataStorage`, `container`, `create`, `getMetadata`, `getContextModuleKey` | — |
| `@nestjs/core` | `HttpAdapterHost` | `() => HttpAdapterHost<T>` | `T`, `isListening`, `httpAdapter`, `listen$`, `init$`, `listening` | Defines the `HttpAdapterHost` object. `HttpAdapterHost` wraps the underlying platform-specific `HttpAdapter`. The `HttpAdapter` is a wrapper around the underlying native HTTP serve |
| `@nestjs/core` | `NestContainer` | `(_applicationConfig?: ApplicationConfig \| undefined, _contextOptions?: NestApplicationContextOptions \| undefined) => NestContainer` | `globalModules`, `modules`, `dynamicModulesMetadata`, `internalProvidersStorage`, `moduleCompiler`, `internalCoreModule`, `serializedGraph`, `applicationConfig`, `contextOptions`, `setHttpAdapter`, `getHttpAdapterRef`, `getHttpAdapterHostRef`, `addModule`, `replaceModule`, `setModule` | — |
| `@nestjs/core` | `LazyModuleLoader` | `(dependenciesScanner: DependenciesScanner, instanceLoader: InstanceLoader<Injector>, moduleCompiler: ModuleCompiler, modulesContainer: ModulesContainer, moduleOverrides?: ModuleOverride[] \| undefined) => LazyModuleLoader` | `dependenciesScanner`, `instanceLoader`, `moduleCompiler`, `modulesContainer`, `moduleOverrides`, `modulesInFlight`, `silentLoadsInFlight`, `loggerBeforeSilentLoads`, `load`, `buildModules`, `createLazyModulesContainer`, `getTargetModuleRef` | — |
| `@nestjs/core` | `ModuleRef` | `(container: NestContainer) => ModuleRef` | `container`, `injector`, `instanceLinksHost`, `get`, `resolve`, `create`, `introspect`, `registerRequestByContextId`, `instantiateClass` | — |
| `@nestjs/core` | `ModulesContainer` | `(entries?: readonly (readonly [string, Module])[] \| null \| undefined) => ModulesContainer` | `applicationId`, `getById`, `getRpcTargetRegistry`, `addRpcTarget` | — |
| `@nestjs/core` | `GraphInspector` | `(container: NestContainer) => GraphInspector` | `container`, `graph`, `enhancersMetadataCache`, `inspectModules`, `registerPartial`, `inspectInstanceWrapper`, `insertEnhancerMetadataCache`, `insertOrphanedEnhancer`, `insertAttachedEnhancer`, `insertEntrypointDefinition`, `insertClassNode`, `insertModuleNode`, `insertModuleToModuleEdges`, `insertEnhancerEdge`, `insertClassToClassEdge` | — |
| `@nestjs/core` | `InitializeOnPreviewAllowlist` | `() => InitializeOnPreviewAllowlist` | — | — |
| `@nestjs/core` | `PartialGraphHost` | `() => PartialGraphHost` | — | — |
| `@nestjs/core` | `SerializedGraph` | `() => SerializedGraph` | `nodes`, `edges`, `entrypoints`, `extras`, `status`, `metadata`, `insertNode`, `insertEdge`, `insertEntrypoint`, `insertOrphanedEnhancer`, `insertAttachedEnhancer`, `getNodeById`, `toJSON`, `toString`, `generateUuidByEdgeDefinition` | — |
| `@nestjs/core` | `MetadataScanner` | `() => MetadataScanner` | `cachedScannedPrototypes`, `scanFromPrototype`, `getAllFilteredMethodNames`, `getAllMethodNames` | — |
| `@nestjs/core` | `MiddlewareBuilder` | `(routesMapper: RoutesMapper, httpAdapter: HttpServer<any, any, any>, routeInfoPathExtractor: RouteInfoPathExtractor) => MiddlewareBuilder` | `routesMapper`, `httpAdapter`, `routeInfoPathExtractor`, `middlewareCollection`, `servedRoutes`, `apply`, `build`, `getHttpAdapter`, `getServedRoutes` | — |
| `@nestjs/core` | `NestApplication` | `(container: NestContainer, httpAdapter: HttpServer<any, any, any>, config: ApplicationConfig, graphInspector: GraphInspector, appOptions?: NestApplicationOptions \| undefined) => NestApplication` | `httpAdapter`, `config`, `graphInspector`, `logger`, `middlewareModule`, `middlewareContainer`, `microservicesModule`, `socketModule`, `routesResolver`, `microservices`, `httpServer`, `isListening`, `isWsModuleRegistered`, `enabledSecurityFeatures`, `securityHook` | — |
| `@nestjs/core` | `NestApplicationContext` | `(container: NestContainer, appOptions?: TOptions \| undefined, contextModule?: Module \| null \| undefined, scope?: Type<any>[] \| undefined) => NestApplicationContext<TOptions>` | `TOptions`, `container`, `appOptions`, `contextModule`, `scope`, `isInitialized`, `injector`, `logger`, `shouldFlushLogsOnOverride`, `shutdownCleanupRefs`, `moduleCompiler`, `shutdownPromise`, `receivedSignal`, `initializationPromise`, `instanceLinksHost` | — |
| `@nestjs/core` | `RouterModule` | `(modulesContainer: ModulesContainer, routes: Routes) => RouterModule` | `modulesContainer`, `routes`, `deepCloneRoutes`, `initialize`, `registerModulePathMetadata`, `updateTargetModulesCache` | — |
| `@nestjs/core` | `Reflector` | `() => Reflector` | `get`, `getAll`, `getAllAndMerge`, `getAllAndOverride` | Helper class providing Nest reflection capabilities. |
| `@nestjs/core/internal` | `InvalidExceptionFilterException` | `() => InvalidExceptionFilterException` | — | — |
| `@nestjs/core/internal` | `RuntimeException` | `(message?: string \| undefined) => RuntimeException` | `what` | — |
| `@nestjs/core/internal` | `DependenciesScanner` | `(container: NestContainer, metadataScanner: MetadataScanner, graphInspector: GraphInspector, applicationConfig?: ApplicationConfig \| undefined) => DependenciesScanner` | `container`, `metadataScanner`, `graphInspector`, `applicationConfig`, `logger`, `applicationProvidersApplyMap`, `scopedEnhancers`, `scan`, `scanForModules`, `insertModule`, `removeModules`, `scanModulesForDependencies`, `reflectImports`, `reflectProviders`, `reflectControllers` | — |
| `@nestjs/core/internal` | `Injector` | `(options?: { preview: boolean; snapshot?: boolean \| undefined; instanceDecorator?: ((target: unkno...) => Injector` | `options`, `logger`, `classesWithoutMetadata`, `instanceDecorator`, `deferredLoads`, `durableDeferredLoads`, `failedInstances`, `failedContexts`, `loadPrototype`, `loadInstance`, `loadMiddleware`, `loadController`, `loadInjectable`, `loadProvider`, `applySettlementSignal` | — |
| `@nestjs/core/internal` | `InstanceLoader` | `(container: NestContainer, injector: TInjector, graphInspector: GraphInspector, logger?: LoggerService \| undefined) => InstanceLoader<TInjector>` | `TInjector`, `container`, `injector`, `graphInspector`, `logger`, `setLogger`, `createInstancesOfDependencies`, `createPrototypes`, `createInstances`, `createPrototypesOfProviders`, `createInstancesOfProviders`, `createPrototypesOfControllers`, `createInstancesOfControllers`, `createPrototypesOfInjectables`, `createInstancesOfInjectables` | — |
| `@nestjs/core/internal` | `InstanceWrapper` | `(metadata?: (Partial<InstanceWrapper<T>> & Partial<InstancePerContext<T>> & { [INSTANCE_ID_SYMBOL]?...) => InstanceWrapper<T>` | `T`, `name`, `token`, `async`, `host`, `isAlias`, `subtype`, `scope`, `metatype`, `inject`, `forwardRef`, `durable`, `initTime`, `settlementSignal`, `values` | — |
| `@nestjs/core/internal` | `InternalCoreModule` | `() => InternalCoreModule` | — | — |
| `@nestjs/core/internal` | `Module` | `(_metatype: Type<any>, container: NestContainer) => Module` | `container`, `id`, `token`, `name`, `isGlobal`, `initOnPreview`, `providers`, `middlewares`, `imports`, `injectables`, `controllers`, `entryProviders`, `exports`, `instance`, `isInstantiated` | — |
| `@nestjs/core/internal` | `ContextUtils` | `() => ContextUtils` | `mapParamType`, `reflectCallbackParamtypes`, `reflectCallbackMetadata`, `reflectPassthrough`, `getParamsHost`, `getArgumentsLength`, `createNullArray`, `mergeParamsMetatypes`, `warnOnMissingParamtypes`, `getCustomFactory`, `getContextFactory` | — |
| `@nestjs/core/internal` | `ExecutionContextHost` | `(args: any[], constructorRef?: Type<any> \| null \| undefined, handler?: Function \| null \| undefined) => ExecutionContextHost` | `args`, `constructorRef`, `handler`, `contextType`, `setType`, `getType`, `getClass`, `getHandler`, `getArgs`, `getArgByIndex`, `switchToRpc`, `switchToHttp`, `switchToWs` | — |
| `@nestjs/core/internal` | `HandlerMetadataStorage` | `() => HandlerMetadataStorage<TValue, TKey>` | `TValue`, `TKey`, `set`, `get` | — |
| `@nestjs/core/internal` | `RouterMethodFactory` | `() => RouterMethodFactory` | `get` | — |
| `@nestjs/core/internal` | `GuardsConsumer` | `() => GuardsConsumer` | `tryActivate`, `createContext`, `pickResult` | — |

## Exported Variables, Constants & Components

| Subpath | Export Name | Type / Value Shape | Notes |
| :--- | :--- | :--- | :--- |
| `@nestjs/core` | `APP_FILTER` | `"APP_FILTER"` | — |
| `@nestjs/core` | `APP_GUARD` | `"APP_GUARD"` | — |
| `@nestjs/core` | `APP_INTERCEPTOR` | `"APP_INTERCEPTOR"` | — |
| `@nestjs/core` | `APP_PIPE` | `"APP_PIPE"` | — |
| `@nestjs/core` | `NestFactory` | `NestFactoryStatic` | Use NestFactory to create an application instance. ### Specifying an entry module Pass the required *root module* for the application via the module parameter. By convention, it is |
| `@nestjs/core` | `INQUIRER` | `"INQUIRER"` | — |
| `@nestjs/core` | `REQUEST` | `"REQUEST"` | — |
| `@nestjs/core/internal` | `MESSAGES` | `{ APPLICATION_START: string; APPLICATION_READY: string; MICROSERVICE_READY: string; UNKNOWN_EXCEP...` | — |
| `@nestjs/core/internal` | `STATIC_CONTEXT` | `ContextId` | — |
| `@nestjs/core/internal` | `FORBIDDEN_MESSAGE` | `"Forbidden resource"` | — |
| `@nestjs/core/internal` | `REQUEST_CONTEXT_ID` | `typeof REQUEST_CONTEXT_ID` | — |
| `@nestjs/core/internal` | `NoopGraphInspector` | `GraphInspector` | — |

## Options, Config Variables & Exported Types

| Subpath | Type / Interface | Key Fields / Properties |
| :--- | :--- | :--- |
| `@nestjs/core` | `IEntryNestModule` | Represents the entry (root) module type accepted by the NestFactory methods. Besides a module class, a dynamic module or a forward reference, it can be plain module metadata (for e |
| `@nestjs/core` | `FilterByInclude` | — |
| `@nestjs/core` | `FilterByMetadataKey` | — |
| `@nestjs/core` | `DiscoveryOptions` | — |
| `@nestjs/core` | `DiscoverableDecorator` | — |
| `@nestjs/core` | `ContextIdResolverFn` | — |
| `@nestjs/core` | `ContextIdResolver` | — |
| `@nestjs/core` | `ContextIdStrategy` | — |
| `@nestjs/core` | `ParamsFactory` | — |
| `@nestjs/core` | `ExternalContextOptions` | — |
| `@nestjs/core` | `ContextId` | — |
| `@nestjs/core` | `HostComponentInfo` | — |
| `@nestjs/core` | `ModuleRefGetOrResolveOpts` | — |
| `@nestjs/core` | `SerializedGraphStatus` | — |
| `@nestjs/core` | `ResolvedRouteHandler` | Loose callable signature shared by the various handler wrappers that are composed before adapter registration (host filter, version filter, request-scoped handler, etc.). They all  |
| `@nestjs/core` | `ResolvedRoute` | Final route description produced during the "collect" phase of the router pipeline and consumed during the "register" phase. Holds the fully composed path, the pre-built handler ch |
| `@nestjs/core` | `ConflictKind` | Distinguishes the two flavors of route overlap. - `duplicate` — identical method + path + version + host registered twice. - `shadow` — patterns can match the same request but are  |
| `@nestjs/core` | `RouteConflict` | — |
| `@nestjs/core` | `RouteResolutionOptions` | Options that control how `Resolver.resolve` walks the controller graph and registers routes on the HTTP adapter. Used internally to thread route-collection and deferred-registratio |
| `@nestjs/core` | `RouteTree` | — |
| `@nestjs/core` | `Routes` | — |
| `@nestjs/core` | `CreateDecoratorOptions` | — |
| `@nestjs/core` | `ReflectableDecorator` | — |
| `@nestjs/core/internal` | `InjectorDependencyContext` | Context of a dependency which gets injected by the injector |
| `@nestjs/core/internal` | `ParamProperties` | — |
| `@nestjs/core/internal` | `ParamsMetadata` | — |
| `@nestjs/core/internal` | `UuidFactoryMode` | `Random`, `Deterministic` |
| `@nestjs/core/internal` | `ModuleDefinition` | — |
| `@nestjs/core/internal` | `ModuleOverride` | — |
| `@nestjs/core/internal` | `SerializedGraphStatus` | — |

## Deprecations & Latest Approach

The following `@deprecated` symbols/options were detected in the installed declarations:

- **`MetadataScanner.scanFromPrototype`** (`@nestjs/core`): Marked @deprecated in declaration.
- **`MetadataScanner.getAllFilteredMethodNames`** (`@nestjs/core`): Marked @deprecated in declaration.
- **`InstanceWrapper.attachRootInquirer`** (`@nestjs/core/internal`): The injector no longer reads the root inquirer from the wrapper (see `isStatic`), as it may be overwritten by a concurrent resolution for another consumer.
- **`InstanceWrapper.getRootInquirer`** (`@nestjs/core/internal`): The injector no longer reads the root inquirer from the wrapper (see `isStatic`), as it may be overwritten by a concurrent resolution for another consumer.
