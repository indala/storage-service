# `@nestjs/common`

- **Installed Version**: `12.7.6` (`package.json` range: `^12.7.6`)
- **Dependency Type**: `dependency`
- **Description**: Decorators, pipes, exceptions and utilities for NestJS applications: @Controller(), @Injectable(), @Body(), ValidationPipe, HttpException and more.
- **License**: `MIT`
- **Homepage**: https://nestjs.com
- **Project Usage**: Imported in **25** file(s)

## Package Entrypoints & Exports

- **Main**: `./index.js`
- **Export Subpaths**: `@nestjs/common`, `@nestjs/common/package.json`, `@nestjs/common/internal`, `@nestjs/common/*.js`, `@nestjs/common/*`
- **Peer Dependencies**: `class-transformer@>=0.4.1`, `class-validator@>=0.13.2`, `reflect-metadata@^0.1.12 || ^0.2.0`, `rxjs@^7.1.0`

## Usage in This Repository

- **Imported Subpaths**: `@nestjs/common`
- **Files**:
  - `src/app.controller.spec.ts`
  - `src/app.controller.ts`
  - `src/app.module.ts`
  - `src/auth/api-key.guard.spec.ts`
  - `src/auth/api-key.guard.ts`
  - `src/bingo/bingo.gateway.ts`
  - `src/bingo/bingo.module.ts`
  - `src/chat/chat.gateway.ts`
  - `src/chat/chat.module.ts`
  - `src/main.ts`
  - `src/process/grobid/grobid.service.spec.ts`
  - `src/process/grobid/grobid.service.ts`
  - `src/process/grobid/pdf-inspector.spec.ts`
  - `src/process/grobid/pdf-inspector.ts`
  - `src/process/grobid/regex-reference.service.spec.ts`
  - `src/process/grobid/regex-reference.service.ts`
  - `src/process/jats/jats-validation.service.ts`
  - `src/process/process.controller.ts`
  - `src/process/process.module.ts`
  - `src/process/process.service.ts`
  - ...and 5 more file(s)

### Imported Symbols Observed

| File | Subpath | Imported Clause |
| :--- | :--- | :--- |
| `src/app.controller.spec.ts` | `@nestjs/common` | `{ HttpException }` |
| `src/app.controller.ts` | `@nestjs/common` | `{ Controller, Get, Head, HttpException, HttpStatus, Redirect, }` |
| `src/app.module.ts` | `@nestjs/common` | `{ Module }` |
| `src/auth/api-key.guard.spec.ts` | `@nestjs/common` | `{ UnauthorizedException }` |
| `src/auth/api-key.guard.ts` | `@nestjs/common` | `{ CanActivate, ExecutionContext, Injectable, UnauthorizedException, }` |
| `src/bingo/bingo.gateway.ts` | `@nestjs/common` | `{ Logger, OnModuleDestroy }` |
| `src/bingo/bingo.module.ts` | `@nestjs/common` | `{ Module }` |
| `src/chat/chat.gateway.ts` | `@nestjs/common` | `{ Logger }` |
| `src/chat/chat.module.ts` | `@nestjs/common` | `{ Module }` |
| `src/main.ts` | `@nestjs/common` | `{ AppModule } from './app.module'; import { ValidationPipe }` |
| `src/process/grobid/grobid.service.spec.ts` | `@nestjs/common` | `{ BadGatewayException, BadRequestException, ServiceUnavailableException, }` |
| `src/process/grobid/grobid.service.ts` | `@nestjs/common` | `{ BadGatewayException, BadRequestException, Injectable, ServiceUnavailableException, }` |
| `src/process/grobid/pdf-inspector.spec.ts` | `@nestjs/common` | `{ BadRequestException }` |
| `src/process/grobid/pdf-inspector.ts` | `@nestjs/common` | `{ BadRequestException }` |
| `src/process/grobid/regex-reference.service.spec.ts` | `@nestjs/common` | `{ BadRequestException }` |

## Exported Functions & Hooks

| Subpath | Function / Hook | Arguments & Return Signature | Notes |
| :--- | :--- | :--- | :--- |
| `@nestjs/common` | `Bind` | `(...decorators: any[]) => MethodDecorator` | Decorator that binds *parameter decorators* to the method that follows. Useful when the language doesn't provide a 'Parameter Decorator' feature (i.e., vanilla JavaScript). |
| `@nestjs/common` | `Catch` | `(...exceptions: (Type<any> \| Abstract<any>)[]) => ClassDecorator` | Decorator that marks a class as a Nest exception filter. An exception filter handles exceptions thrown by or not handled by your application code. The decorated class must implemen |
| `@nestjs/common` | `Controller` | `() => ClassDecorator` | Decorator that marks a class as a Nest controller that can receive inbound requests and produce responses. An HTTP Controller responds to inbound HTTP Requests and produces HTTP Re |
| `@nestjs/common` | `flatten` | `(arr: T) => T extends (infer R)[] ? R : never` | — |
| `@nestjs/common` | `Dependencies` | `(...dependencies: unknown[]) => ClassDecorator` | Decorator that sets required dependencies (required with a vanilla JavaScript objects) |
| `@nestjs/common` | `UseFilters` | `(...filters: (Function \| ExceptionFilter<any>)[]) => MethodDecorator & ClassDecorator` | Decorator that binds exception filters to the scope of the controller or method, depending on its context. When `@UseFilters` is used at the controller level, the filter will be ap |
| `@nestjs/common` | `Inject` | `(token?: InjectionToken \| ForwardReference<any> \| undefined) => PropertyDecorator & ParameterDecorator` | Decorator that marks a constructor parameter as a target for [Dependency Injection (DI)](https://docs.nestjs.com/providers#dependency-injection). Any injected provider must be visi |
| `@nestjs/common` | `Injectable` | `(options?: ScopeOptions \| undefined) => ClassDecorator` | Decorator that marks a class as a [provider](https://docs.nestjs.com/providers). Providers can be injected into other classes via constructor parameter injection using Nest's built |
| `@nestjs/common` | `mixin` | `(mixinClass: Type<T>) => Type<T>` | — |
| `@nestjs/common` | `Optional` | `() => PropertyDecorator & ParameterDecorator` | Parameter decorator for an injected dependency marking the dependency as optional. For example: ```typescript constructor(@Optional() |
| `@nestjs/common` | `SetMetadata` | `(metadataKey: K, metadataValue: V) => CustomDecorator<K>` | Decorator that assigns metadata to the class/function using the specified `key`. Requires two parameters: - `key` - a value defining the key under which the metadata is stored - `v |
| `@nestjs/common` | `UseGuards` | `(...guards: (Function \| CanActivate)[]) => MethodDecorator & ClassDecorator` | Decorator that binds guards to the scope of the controller or method, depending on its context. When `@UseGuards` is used at the controller level, the guard will be applied to ever |
| `@nestjs/common` | `UseInterceptors` | `(...interceptors: (Function \| NestInterceptor<any, any>)[]) => MethodDecorator & ClassDecorator` | Decorator that binds interceptors to the scope of the controller or method, depending on its context. When `@UseInterceptors` is used at the controller level, the interceptor will  |
| `@nestjs/common` | `UsePipes` | `(...pipes: (Function \| PipeTransform<any, any>)[]) => ClassDecorator & MethodDecorator` | Decorator that binds pipes to the scope of the controller or method, depending on its context. When `@UsePipes` is used at the controller level, the pipe will be applied to every h |
| `@nestjs/common` | `applyDecorators` | `(...decorators: (MethodDecorator \| ClassDecorator \| PropertyDecorator \| ParameterDecorator)[]) => ComposedDecorator` | Function that returns a new decorator that applies all decorators provided by param Useful to build new decorators (or a decorator factory) encapsulating multiple decorators relate |
| `@nestjs/common` | `Version` | `(version: VersionValue) => MethodDecorator` | Sets the version of the endpoint to the passed version |
| `@nestjs/common` | `Global` | `() => ClassDecorator` | Decorator that makes a module global-scoped. Once imported into any module, a global-scoped module will be visible in all modules. Thereafter, modules that wish to inject a service |
| `@nestjs/common` | `Module` | `(metadata: ModuleMetadata) => ClassDecorator` | Decorator that marks a class as a [module](https://docs.nestjs.com/modules). Modules are used by Nest to organize the application structure into scopes. Controllers and Providers a |
| `@nestjs/common` | `RequestMapping` | `(metadata?: RequestMappingMetadata \| undefined) => MethodDecorator` | — |
| `@nestjs/common` | `Post` | `(path?: string \| string[] \| undefined) => MethodDecorator` | Route handler (method) Decorator. Routes HTTP POST requests to the specified path. |
| `@nestjs/common` | `Get` | `(path?: string \| string[] \| undefined) => MethodDecorator` | Route handler (method) Decorator. Routes HTTP GET requests to the specified path. |
| `@nestjs/common` | `Delete` | `(path?: string \| string[] \| undefined) => MethodDecorator` | Route handler (method) Decorator. Routes HTTP DELETE requests to the specified path. |
| `@nestjs/common` | `Put` | `(path?: string \| string[] \| undefined) => MethodDecorator` | Route handler (method) Decorator. Routes HTTP PUT requests to the specified path. |
| `@nestjs/common` | `Patch` | `(path?: string \| string[] \| undefined) => MethodDecorator` | Route handler (method) Decorator. Routes HTTP PATCH requests to the specified path. |
| `@nestjs/common` | `Options` | `(path?: string \| string[] \| undefined) => MethodDecorator` | Route handler (method) Decorator. Routes HTTP OPTIONS requests to the specified path. |
| `@nestjs/common` | `Head` | `(path?: string \| string[] \| undefined) => MethodDecorator` | Route handler (method) Decorator. Routes HTTP HEAD requests to the specified path. |
| `@nestjs/common` | `All` | `(path?: string \| string[] \| undefined) => MethodDecorator` | Route handler (method) Decorator. Routes all HTTP requests to the specified path. |
| `@nestjs/common` | `Search` | `(path?: string \| string[] \| undefined) => MethodDecorator` | Route handler (method) Decorator. Routes HTTP SEARCH requests to the specified path. |
| `@nestjs/common` | `QueryMethod` | `(path?: string \| string[] \| undefined) => MethodDecorator` | Route handler (method) Decorator. Routes HTTP QUERY requests to the specified path. **Note**: this is named `QueryMethod` (rather than `Query`) to avoid a name clash with the `@Que |
| `@nestjs/common` | `Propfind` | `(path?: string \| string[] \| undefined) => MethodDecorator` | Route handler (method) Decorator. Routes Webdav PROPFIND requests to the specified path. |
| `@nestjs/common` | `Proppatch` | `(path?: string \| string[] \| undefined) => MethodDecorator` | Route handler (method) Decorator. Routes Webdav PROPPATCH requests to the specified path. |
| `@nestjs/common` | `Mkcol` | `(path?: string \| string[] \| undefined) => MethodDecorator` | Route handler (method) Decorator. Routes Webdav MKCOL requests to the specified path. |
| `@nestjs/common` | `Copy` | `(path?: string \| string[] \| undefined) => MethodDecorator` | Route handler (method) Decorator. Routes Webdav COPY requests to the specified path. |
| `@nestjs/common` | `Move` | `(path?: string \| string[] \| undefined) => MethodDecorator` | Route handler (method) Decorator. Routes Webdav MOVE requests to the specified path. |
| `@nestjs/common` | `Lock` | `(path?: string \| string[] \| undefined) => MethodDecorator` | Route handler (method) Decorator. Routes Webdav LOCK requests to the specified path. |
| `@nestjs/common` | `Unlock` | `(path?: string \| string[] \| undefined) => MethodDecorator` | Route handler (method) Decorator. Routes Webdav UNLOCK requests to the specified path. |
| `@nestjs/common` | `assignMetadata` | `(args: TArgs, paramtype: TParamtype, index: number, options?: ({ data?: ParamData \| undefined; } & ParameterDecoratorOptions) \| ParamData \| undefined, ...legacyPipes: (PipeTransform<any, any> \| Type<PipeTransform<any, any>>)[]) => TArgs & { [x: string]: { schema?: any; index: number; data: ParamData \| undef...` | — |
| `@nestjs/common` | `UploadedFile` | `() => ParameterDecorator` | Route handler parameter decorator. Extracts the `file` object and populates the decorated parameter with the value of `file`. Used in conjunction with [multer middleware](https://g |
| `@nestjs/common` | `UploadedFiles` | `() => ParameterDecorator` | Route handler parameter decorator. Extracts the `files` object and populates the decorated parameter with the value of `files`. Used in conjunction with [multer middleware](https:/ |
| `@nestjs/common` | `Query` | `() => ParameterDecorator` | Route handler parameter decorator. Extracts the `query` property from the `req` object and populates the decorated parameter with the value of `query`. May also apply pipes to the  |
| `@nestjs/common` | `Body` | `() => ParameterDecorator` | Route handler parameter decorator. Extracts the entire `body` object from the `req` object and populates the decorated parameter with the value of `body`. For example: ```typescrip |
| `@nestjs/common` | `RawBody` | `() => ParameterDecorator` | Route handler parameter decorator. Extracts the `rawBody` Buffer property from the `req` object and populates the decorated parameter with that value. For example: ```typescript as |
| `@nestjs/common` | `Param` | `() => ParameterDecorator` | Route handler parameter decorator. Extracts the `params` property from the `req` object and populates the decorated parameter with the value of `params`. May also apply pipes to th |
| `@nestjs/common` | `HostParam` | `() => ParameterDecorator` | Route handler parameter decorator. Extracts the `hosts` property from the `req` object and populates the decorated parameter with the value of `hosts`. May also apply pipes to the  |
| `@nestjs/common` | `Cookies` | `(property?: string \| PipeTransform<any, any> \| Type<PipeTransform<any, any>> \| undefined, ...pipes: (PipeTransform<any, any> \| Type<PipeTransform<any, any>>)[]) => ParameterDecorator` | Route handler parameter decorator. Extracts the cookies sent with the request (all of them, or a single one by name) and populates the decorated parameter with that value. May also |
| `@nestjs/common` | `SignedCookies` | `(property?: string \| PipeTransform<any, any> \| Type<PipeTransform<any, any>> \| undefined, ...pipes: (PipeTransform<any, any> \| Type<PipeTransform<any, any>>)[]) => ParameterDecorator` | Route handler parameter decorator. Extracts the signed cookies sent with the request (all of them, or a single one by name), verified against the `cookies.secret` application optio |
| `@nestjs/common` | `Request` | `() => ParameterDecorator` | Route handler parameter decorator. Extracts the `Request` object from the underlying platform and populates the decorated parameter with the value of `Request`. Example: `logout(@R |
| `@nestjs/common` | `Response` | `(options?: ResponseDecoratorOptions \| undefined) => ParameterDecorator` | Route handler parameter decorator. Extracts the `Response` object from the underlying platform and populates the decorated parameter with the value of `Response`. Example: `logout( |
| `@nestjs/common` | `Next` | `() => ParameterDecorator` | Route handler parameter decorator. Extracts reference to the `Next` function from the underlying platform and populates the decorated parameter with the value of `Next`. |
| `@nestjs/common` | `Ip` | `() => ParameterDecorator` | Route handler parameter decorator. Extracts the `Ip` property from the `req` object and populates the decorated parameter with the value of `ip`. |
| `@nestjs/common` | `Session` | `() => ParameterDecorator` | Route handler parameter decorator. Extracts the `Session` object from the underlying platform and populates the decorated parameter with the value of `Session`. |
| `@nestjs/common` | `Headers` | `(property?: string \| undefined) => ParameterDecorator` | Route handler parameter decorator. Extracts the `headers` property from the `req` object and populates the decorated parameter with the value of `headers`. For example: `async upda |
| `@nestjs/common` | `Req` | `() => ParameterDecorator` | Route handler parameter decorator. Extracts the `Request` object from the underlying platform and populates the decorated parameter with the value of `Request`. Alias for |
| `@nestjs/common` | `Res` | `(options?: ResponseDecoratorOptions \| undefined) => ParameterDecorator` | Route handler parameter decorator. Extracts the `Response` object from the underlying platform and populates the decorated parameter with the value of `Response`. Alias for |
| `@nestjs/common` | `HttpCode` | `(statusCode: number) => MethodDecorator` | Request method Decorator. Defines the HTTP response status code. Overrides default status code for the decorated request method. |
| `@nestjs/common` | `createParamDecorator` | `(factory: CustomParamFactory<FactoryData, FactoryOutput>, enhancers?: ParameterDecorator[] \| undefined) => (...dataOrPipes: (PipeTransform<any, any> \| ParameterDecoratorOptions \| Type<...` | Defines route param decorator |
| `@nestjs/common` | `Render` | `(template: string) => MethodDecorator` | Route handler method Decorator. Defines a template to be rendered by the controller. For example: `@Render('index')` |
| `@nestjs/common` | `Header` | `(name: string, value: string \| (() => string)) => MethodDecorator` | Request method Decorator. Sets a response header. For example: `@Header('Cache-Control', 'none')` `@Header('Cache-Control', () => 'none')` |
| `@nestjs/common` | `Redirect` | `(url?: string \| undefined, statusCode?: number \| undefined) => MethodDecorator` | Redirects request to the specified URL. |
| `@nestjs/common` | `Sse` | `(path?: string \| undefined, options?: SseOptions \| undefined) => MethodDecorator` | Declares this route as a Server-Sent-Events endpoint Events wait in memory for a client that is not reading them. Once more than `maxPendingDataLength` characters of event data (4M |

_Showing first 60 of 90 exported functions._

## Exported Classes & Constructors

| Subpath | Class | Constructor Signature | Key Members | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `@nestjs/common` | `BadGatewayException` | `(objectOrError?: any, descriptionOrOptions?: string \| HttpExceptionOptions \| undefined) => BadGatewayException` | — | Defines an HTTP exception for *Bad Gateway* type errors. |
| `@nestjs/common` | `BadRequestException` | `(objectOrError?: any, descriptionOrOptions?: string \| HttpExceptionOptions \| undefined) => BadRequestException` | — | Defines an HTTP exception for *Bad Request* type errors. |
| `@nestjs/common` | `ConflictException` | `(objectOrError?: any, descriptionOrOptions?: string \| HttpExceptionOptions \| undefined) => ConflictException` | — | Defines an HTTP exception for *Conflict* type errors. |
| `@nestjs/common` | `ForbiddenException` | `(objectOrError?: any, descriptionOrOptions?: string \| HttpExceptionOptions \| undefined) => ForbiddenException` | — | Defines an HTTP exception for *Forbidden* type errors. |
| `@nestjs/common` | `GatewayTimeoutException` | `(objectOrError?: any, descriptionOrOptions?: string \| HttpExceptionOptions \| undefined) => GatewayTimeoutException` | — | Defines an HTTP exception for *Gateway Timeout* type errors. |
| `@nestjs/common` | `GoneException` | `(objectOrError?: any, descriptionOrOptions?: string \| HttpExceptionOptions \| undefined) => GoneException` | — | Defines an HTTP exception for *Gone* type errors. |
| `@nestjs/common` | `HttpVersionNotSupportedException` | `(objectOrError?: any, descriptionOrOptions?: string \| HttpExceptionOptions \| undefined) => HttpVersionNotSupportedException` | — | Defines an HTTP exception for *Http Version Not Supported* type errors. |
| `@nestjs/common` | `HttpException` | `(response: string \| Record<string, any>, status: number, options?: HttpExceptionOptions \| undefined) => HttpException` | `response`, `status`, `options`, `cause`, `errorCode`, `initCause`, `initErrorCode`, `initMessage`, `initName`, `getResponse`, `getStatus` | Defines the base Nest HTTP exception, which is handled by the default Exceptions Handler. |
| `@nestjs/common` | `ImATeapotException` | `(objectOrError?: any, descriptionOrOptions?: string \| HttpExceptionOptions \| undefined) => ImATeapotException` | — | Defines an HTTP exception for *ImATeapotException* type errors. Any attempt to brew coffee with a teapot should result in the error code "418 I'm a teapot". The resulting entity bo |
| `@nestjs/common` | `InternalServerErrorException` | `(objectOrError?: any, descriptionOrOptions?: string \| HttpExceptionOptions \| undefined) => InternalServerErrorException` | — | Defines an HTTP exception for *Internal Server Error* type errors. |
| `@nestjs/common` | `IntrinsicException` | `(message?: string \| undefined) => IntrinsicException` | — | Exception that represents an intrinsic error in the application. When thrown, the default exception filter will not log the error message. |
| `@nestjs/common` | `MethodNotAllowedException` | `(objectOrError?: any, descriptionOrOptions?: string \| HttpExceptionOptions \| undefined) => MethodNotAllowedException` | — | Defines an HTTP exception for *Method Not Allowed* type errors. |
| `@nestjs/common` | `MisdirectedException` | `(objectOrError?: any, descriptionOrOptions?: string \| HttpExceptionOptions \| undefined) => MisdirectedException` | — | Defines an HTTP exception for *Misdirected* type errors. |
| `@nestjs/common` | `NotAcceptableException` | `(objectOrError?: any, descriptionOrOptions?: string \| HttpExceptionOptions \| undefined) => NotAcceptableException` | — | Defines an HTTP exception for *Not Acceptable* type errors. |
| `@nestjs/common` | `NotFoundException` | `(objectOrError?: any, descriptionOrOptions?: string \| HttpExceptionOptions \| undefined) => NotFoundException` | — | Defines an HTTP exception for *Not Found* type errors. |
| `@nestjs/common` | `NotImplementedException` | `(objectOrError?: any, descriptionOrOptions?: string \| HttpExceptionOptions \| undefined) => NotImplementedException` | — | Defines an HTTP exception for *Not Implemented* type errors. |
| `@nestjs/common` | `PayloadTooLargeException` | `(objectOrError?: any, descriptionOrOptions?: string \| HttpExceptionOptions \| undefined) => PayloadTooLargeException` | — | Defines an HTTP exception for *Payload Too Large* type errors. |
| `@nestjs/common` | `PreconditionFailedException` | `(objectOrError?: any, descriptionOrOptions?: string \| HttpExceptionOptions \| undefined) => PreconditionFailedException` | — | Defines an HTTP exception for *Precondition Failed* type errors. |
| `@nestjs/common` | `RequestTimeoutException` | `(objectOrError?: any, descriptionOrOptions?: string \| HttpExceptionOptions \| undefined) => RequestTimeoutException` | — | Defines an HTTP exception for *Request Timeout* type errors. |
| `@nestjs/common` | `ServiceUnavailableException` | `(objectOrError?: any, descriptionOrOptions?: string \| HttpExceptionOptions \| undefined) => ServiceUnavailableException` | — | Defines an HTTP exception for *Service Unavailable* type errors. |
| `@nestjs/common` | `UnauthorizedException` | `(objectOrError?: any, descriptionOrOptions?: string \| HttpExceptionOptions \| undefined) => UnauthorizedException` | — | Defines an HTTP exception for *Unauthorized* type errors. |
| `@nestjs/common` | `UnprocessableEntityException` | `(objectOrError?: any, descriptionOrOptions?: string \| HttpExceptionOptions \| undefined) => UnprocessableEntityException` | — | Defines an HTTP exception for *Unprocessable Entity* type errors. |
| `@nestjs/common` | `UnsupportedMediaTypeException` | `(objectOrError?: any, descriptionOrOptions?: string \| HttpExceptionOptions \| undefined) => UnsupportedMediaTypeException` | — | Defines an HTTP exception for *Unsupported Media Type* type errors. |
| `@nestjs/common` | `StreamableFile` | `(buffer: Uint8Array<ArrayBufferLike>, options?: StreamableFileOptions \| undefined) => StreamableFile` | `options`, `stream`, `logger`, `handleError`, `logError`, `getStream`, `getHeaders`, `errorHandler`, `setErrorHandler`, `errorLogger`, `setErrorLogger` | — |
| `@nestjs/common` | `ConfigurableModuleBuilder` | `(options?: ConfigurableModuleBuilderOptions \| undefined, parentBuilder?: ConfigurableModuleBuilder<ModuleOptions, "register", "create", {}> \| undefined) => ConfigurableModuleBuilder<ModuleOptions, StaticMethodKey, FactoryClassMethodK...` | `ModuleOptions`, `StaticMethodKey`, `FactoryClassMethodKey`, `ExtraModuleDefinitionOptions`, `staticMethodKey`, `factoryClassMethodKey`, `extras`, `transformModuleDefinition`, `logger`, `options`, `setExtras`, `setClassMethodName`, `setFactoryMethodName`, `build`, `constructInjectionTokenString` | Factory that lets you create configurable modules and provides a way to reduce the majority of dynamic module boilerplate. |
| `@nestjs/common` | `DefaultValuePipe` | `(defaultValue: R) => DefaultValuePipe<T, R>` | `T`, `R`, `defaultValue`, `transform`, `copyDefaultValue` | Defines the built-in DefaultValue Pipe A default value that is an array or a plain object is copied on every call (along with the arrays and plain objects nested in it), so that a  |
| `@nestjs/common` | `FileTypeValidator` | `(validationOptions: FileTypeValidatorOptions) => FileTypeValidator` | `detectedMimeTypes`, `buildErrorMessage`, `isValid`, `matchesFileType` | Defines the built-in FileTypeValidator. It validates incoming files by examining their magic numbers using the file-type package, providing more reliable file type validation than  |
| `@nestjs/common` | `FileValidator` | `(validationOptions: TValidationOptions) => FileValidator<TValidationOptions, TFile>` | `TValidationOptions`, `TFile`, `validationOptions`, `isValid`, `buildErrorMessage` | Interface describing FileValidators, which can be added to a ParseFilePipe |
| `@nestjs/common` | `MaxFileSizeValidator` | `(validationOptions: MaxFileSizeValidatorOptions) => MaxFileSizeValidator` | `buildErrorMessage`, `isValid` | Defines the built-in MaxSize File Validator |
| `@nestjs/common` | `ParseFilePipe` | `(options?: ParseFileOptions \| undefined) => ParseFilePipe` | `exceptionFactory`, `validators`, `fileIsRequired`, `transform`, `validateFilesOrFile`, `isFilesByField`, `thereAreNoFilesIn`, `validate`, `validateOrThrow`, `getValidators` | Defines the built-in ParseFile Pipe. This pipe can be used to validate incoming files with `@UploadedFile()` decorator. You can use either other specific built-in validators or pro |
| `@nestjs/common` | `ParseFilePipeBuilder` | `() => ParseFilePipeBuilder` | `validators`, `addMaxSizeValidator`, `addFileTypeValidator`, `addValidator`, `build` | — |
| `@nestjs/common` | `ParseArrayPipe` | `(options?: ParseArrayPipeOptions \| undefined) => ParseArrayPipe` | `options`, `validationPipe`, `exceptionFactory`, `createdExceptions`, `transform`, `trackCreatedException`, `getCreatedExceptionMessages`, `getListedMessages`, `chargeValidationErrors`, `isExpectedTypePrimitive`, `validatePrimitive`, `isNumeric` | Defines the built-in ParseArray Pipe |
| `@nestjs/common` | `ParseBoolPipe` | `(options?: ParseBoolPipeOptions \| undefined) => ParseBoolPipe` | `options`, `exceptionFactory`, `transform`, `isTrue`, `isFalse` | Defines the built-in ParseBool Pipe |
| `@nestjs/common` | `ParseDatePipe` | `(options?: ParseDatePipeOptions \| undefined) => ParseDatePipe` | `options`, `exceptionFactory`, `transform`, `hasDayPastMonthEnd`, `matchNamedMonthDate` | — |
| `@nestjs/common` | `ParseEnumPipe` | `(enumType: T, options?: ParseEnumPipeOptions \| undefined) => ParseEnumPipe<T>` | `T`, `enumType`, `options`, `exceptionFactory`, `cachedEnumValues`, `transform`, `isEnum`, `toEnumValue`, `getEnumValues`, `computeEnumValues` | Defines the built-in ParseEnum Pipe |

## Exported Variables, Constants & Components

| Subpath | Export Name | Type / Value Shape | Notes |
| :--- | :--- | :--- | :--- |
| `@nestjs/common` | `VERSION_NEUTRAL` | `typeof VERSION_NEUTRAL` | Indicates that this will work for any version passed in the request, or no version. |
| `@nestjs/common` | `SSE_ABORT_CONTROLLER` | `typeof SSE_ABORT_CONTROLLER` | Symbol used to carry the per-request SSE `AbortController` on the request object. The controller is attached by the framework before the route handler runs and is aborted when the  |
| `@nestjs/common` | `LOG_LEVELS` | `["verbose", "debug", "log", "warn", "error", "fatal"]` | — |
| `@nestjs/common/internal` | `MODULE_METADATA` | `{ IMPORTS: string; PROVIDERS: string; CONTROLLERS: string; EXPORTS: string; }` | — |
| `@nestjs/common/internal` | `GLOBAL_MODULE_METADATA` | `"__module:global__"` | — |
| `@nestjs/common/internal` | `HOST_METADATA` | `"host"` | — |
| `@nestjs/common/internal` | `PATH_METADATA` | `"path"` | — |
| `@nestjs/common/internal` | `PARAMTYPES_METADATA` | `"design:paramtypes"` | — |
| `@nestjs/common/internal` | `SELF_DECLARED_DEPS_METADATA` | `"self:paramtypes"` | — |
| `@nestjs/common/internal` | `OPTIONAL_DEPS_METADATA` | `"optional:paramtypes"` | — |
| `@nestjs/common/internal` | `PROPERTY_DEPS_METADATA` | `"self:properties_metadata"` | — |
| `@nestjs/common/internal` | `OPTIONAL_PROPERTY_DEPS_METADATA` | `"optional:properties_metadata"` | — |
| `@nestjs/common/internal` | `SCOPE_OPTIONS_METADATA` | `"scope:options"` | — |
| `@nestjs/common/internal` | `METHOD_METADATA` | `"method"` | — |
| `@nestjs/common/internal` | `ROUTE_ARGS_METADATA` | `"__routeArguments__"` | — |
| `@nestjs/common/internal` | `CUSTOM_ROUTE_ARGS_METADATA` | `"__customRouteArgs__"` | — |
| `@nestjs/common/internal` | `FILTER_CATCH_EXCEPTIONS` | `"__filterCatchExceptions__"` | — |
| `@nestjs/common/internal` | `PIPES_METADATA` | `"__pipes__"` | — |
| `@nestjs/common/internal` | `GUARDS_METADATA` | `"__guards__"` | — |
| `@nestjs/common/internal` | `INTERCEPTORS_METADATA` | `"__interceptors__"` | — |
| `@nestjs/common/internal` | `EXCEPTION_FILTERS_METADATA` | `"__exceptionFilters__"` | — |
| `@nestjs/common/internal` | `ENHANCER_KEY_TO_SUBTYPE_MAP` | `{ readonly __guards__: "guard"; readonly __interceptors__: "interceptor"; readonly __pipes__: "pi...` | — |
| `@nestjs/common/internal` | `RENDER_METADATA` | `"__renderTemplate__"` | — |
| `@nestjs/common/internal` | `HTTP_CODE_METADATA` | `"__httpCode__"` | — |
| `@nestjs/common/internal` | `MODULE_PATH` | `"__module_path__"` | — |
| `@nestjs/common/internal` | `HEADERS_METADATA` | `"__headers__"` | — |
| `@nestjs/common/internal` | `REDIRECT_METADATA` | `"__redirect__"` | — |
| `@nestjs/common/internal` | `RESPONSE_PASSTHROUGH_METADATA` | `"__responsePassthrough__"` | — |
| `@nestjs/common/internal` | `SSE_METADATA` | `"__sse__"` | — |
| `@nestjs/common/internal` | `SSE_OPTIONS_METADATA` | `"__sseOptions__"` | — |
| `@nestjs/common/internal` | `VERSION_METADATA` | `"__version__"` | — |
| `@nestjs/common/internal` | `INJECTABLE_WATERMARK` | `"__injectable__"` | — |
| `@nestjs/common/internal` | `CONTROLLER_WATERMARK` | `"__controller__"` | — |
| `@nestjs/common/internal` | `CATCH_WATERMARK` | `"__catch__"` | — |
| `@nestjs/common/internal` | `ENTRY_PROVIDER_WATERMARK` | `"__entryProvider__"` | — |
| `@nestjs/common/internal` | `clc` | `{ bold: (text: string) => string; green: (text: string) => string; yellow: (text: string) => stri...` | — |

## Options, Config Variables & Exported Types

| Subpath | Type / Interface | Key Fields / Properties |
| :--- | :--- | :--- |
| `@nestjs/common` | `Abstract` | — |
| `@nestjs/common` | `ArgumentMetadata` | Interface describing a pipe implementation's `transform()` method metadata argument. |
| `@nestjs/common` | `ArgumentsHost` | Provides methods for retrieving the arguments being passed to a handler. Allows choosing the appropriate execution context (e.g., Http, RPC, or WebSockets) to retrieve the argument |
| `@nestjs/common` | `BeforeApplicationShutdown` | — |
| `@nestjs/common` | `CallHandler` | Interface providing access to the response stream. |
| `@nestjs/common` | `CanActivate` | Interface defining the `canActivate()` function that must be implemented by a guard. Return value indicates whether or not the current request is allowed to proceed. Return can be  |
| `@nestjs/common` | `ClassProvider` | Interface defining a *Class* type provider. For example: ```typescript const configServiceProvider = { provide: ConfigService, useClass: process.env.NODE_ENV === 'development' ? De |
| `@nestjs/common` | `ContentSecurityPolicyDirectiveValue` | Value of a Content-Security-Policy directive: - a string or a list of strings: the directive's source expressions (keywords must be quoted, e.g. `"'self'"`); - `true` or an empty l |
| `@nestjs/common` | `ContentSecurityPolicyOptions` | — |
| `@nestjs/common` | `ContextType` | — |
| `@nestjs/common` | `CookieSerializeOptions` | Attributes of a `Set-Cookie` header written by `HttpServer.setCookie()` and `HttpServer.clearCookie()`. |
| `@nestjs/common` | `CookiesOptions` | The `cookies` option of `NestFactory.create()`. |
| `@nestjs/common` | `CorsOptions` | Interface describing CORS options that can be set. |
| `@nestjs/common` | `CorsOptionsDelegate` | — |
| `@nestjs/common` | `CsrfProtectionOptions` | Options for `app.enableCsrfProtection()`. The protection is based on Fetch Metadata (`Sec-Fetch-Site`) with an `Origin`/`Host` fallback, following the algorithm of Go's `net/http.C |
| `@nestjs/common` | `DynamicModule` | Interface defining a Dynamic Module. |
| `@nestjs/common` | `ExceptionFilter` | Interface describing implementation of an exception filter. |
| `@nestjs/common` | `ExecutionContext` | Interface describing details about the current request pipeline. |
| `@nestjs/common` | `ExistingProvider` | Interface defining an *Existing* (aliased) type provider. For example: ```typescript const loggerAliasProvider = { provide: 'AliasedLoggerService', useExisting: LoggerService }; `` |
| `@nestjs/common` | `FactoryProvider` | Interface defining a *Factory* type provider. For example: ```typescript const connectionFactory = { provide: 'CONNECTION', useFactory: (optionsProvider: OptionsProvider) => { cons |
| `@nestjs/common` | `ForwardReference` | — |
| `@nestjs/common` | `GetOrResolveOptions` | — |
| `@nestjs/common` | `GlobalPrefixOptions` | — |
| `@nestjs/common` | `HttpArgumentsHost` | Methods to obtain request and response objects. |
| `@nestjs/common` | `HttpServer` | Contract between the Nest core (`NestApplication`, the router, the middleware module and the exception layer) and an HTTP platform such as Express or Fastify. Implementations norma |
| `@nestjs/common` | `HttpExceptionBody` | — |
| `@nestjs/common` | `HttpExceptionBodyMessage` | — |
| `@nestjs/common` | `HttpRedirectResponse` | — |
| `@nestjs/common` | `HttpsOptions` | Interface describing Https Options that can be set. |
| `@nestjs/common` | `INestApplication` | Interface defining the core NestApplication object. |
| `@nestjs/common` | `INestApplicationContext` | Interface defining NestApplicationContext. |
| `@nestjs/common` | `INestMicroservice` | Interface describing Microservice Context. |
| `@nestjs/common` | `ITransportServer` | Interface describing the shape of a transport server. Used as the return type of `getTransportServer()` to provide autocomplete without creating circular dependencies. |
| `@nestjs/common` | `InjectionToken` | — |
| `@nestjs/common` | `IntrospectionResult` | — |
| `@nestjs/common` | `MessageEvent` | — |
| `@nestjs/common` | `MiddlewareConsumer` | Interface defining method for applying user defined middleware to routes. |
| `@nestjs/common` | `ModuleMetadata` | Interface defining the property object that describes the module. |
| `@nestjs/common` | `NestApplicationOptions` | — |
| `@nestjs/common` | `NestHybridApplicationOptions` | — |
| `@nestjs/common` | `NestInterceptor` | Interface describing implementation of an interceptor. |
| `@nestjs/common` | `NestMiddleware` | — |
| `@nestjs/common` | `PreRequestHook` | Interface describing a global preRequest hook for microservices. Hooks are executed before guards, allowing setup of context (e.g. AsyncLocalStorage) that is available to all downs |
| `@nestjs/common` | `NestModule` | — |
| `@nestjs/common` | `OnApplicationBootstrap` | Interface defining method called once the application has fully started and is bootstrapped. |

_Showing first 45 of 141 exported types/interfaces._

## Deprecations & Latest Approach

The following `@deprecated` symbols/options were detected in the installed declarations:

- **`ParseArrayOptions`** (`@nestjs/common`): Use `ParseArrayPipeOptions` instead.
