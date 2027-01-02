# `@nestjs/platform-fastify`

- **Installed Version**: `12.7.6` (`package.json` range: `12.7.6`)
- **Dependency Type**: `dependency`
- **Description**: Run NestJS on Fastify: the HTTP adapter with Fastify's plugins, JSON schemas and serialization.
- **License**: `MIT`
- **Homepage**: https://nestjs.com
- **Project Usage**: Imported in **1** file(s)

## Package Entrypoints & Exports

- **Main**: `./index.js`
- **Export Subpaths**: `@nestjs/platform-fastify`, `@nestjs/platform-fastify/package.json`, `@nestjs/platform-fastify/multipart`, `@nestjs/platform-fastify/*.js`, `@nestjs/platform-fastify/*`
- **Peer Dependencies**: `@fastify/multipart@^10.1.0`, `@fastify/static@^10.1.10`, `@fastify/view@^10.0.0 || ^11.0.0 || ^12.0.0`, `@nestjs/common@^12.0.0`, `@nestjs/core@^12.0.0`, `rxjs@^7.1.0`

## Usage in This Repository

- **Imported Subpaths**: `@nestjs/platform-fastify`
- **Files**:
  - `src/main.ts`

### Imported Symbols Observed

| File | Subpath | Imported Clause |
| :--- | :--- | :--- |
| `src/main.ts` | `@nestjs/platform-fastify` | `{ FastifyAdapter, NestFastifyApplication, }` |

## Exported Functions & Hooks

| Subpath | Function / Hook | Arguments & Return Signature | Notes |
| :--- | :--- | :--- | :--- |
| `@nestjs/platform-fastify` | `RouteConfig` | `(config: any) => CustomDecorator<string>` | — |
| `@nestjs/platform-fastify` | `RouteConstraints` | `(config: RouteConstraint \| undefined) => CustomDecorator<string>` | — |
| `@nestjs/platform-fastify` | `RouteSchema` | `(schema: FastifySchema) => CustomDecorator<string>` | — |
| `@nestjs/platform-fastify` | `AnyFilesInterceptor` | `(localOptions?: MultipartOptions \| undefined) => Type<NestInterceptor<any, any>>` | Accepts every file, in any field, and exposes them as an array in `req.files` (`@UploadedFiles()`). The Fastify counterpart of platform-express's `AnyFilesInterceptor`. |
| `@nestjs/platform-fastify` | `FileFieldsInterceptor` | `(uploadFields: MultipartField[], localOptions?: MultipartOptions \| undefined) => Type<NestInterceptor<any, any>>` | Accepts files in each of `uploadFields` and exposes them grouped by field name in `req.files` (`@UploadedFiles()`). The Fastify counterpart of platform-express's `FileFieldsInterce |
| `@nestjs/platform-fastify` | `FileStreamInterceptor` | `(fieldName: string, localOptions?: Omit<MultipartOptions, "dest" \| "storage"> \| undefined) => Type<NestInterceptor<any, any>>` | Hands the route handler a single file in `fieldName` as a stream (`req.file.stream`, see `MultipartFileStream`), without buffering it or writing it to disk. Fastify only; there is  |
| `@nestjs/platform-fastify` | `FileInterceptor` | `(fieldName: string, localOptions?: MultipartOptions \| undefined) => Type<NestInterceptor<any, any>>` | Accepts a single file in `fieldName` and exposes it as `req.file` (`@UploadedFile()`), with the text fields in `req.body`. The Fastify counterpart of platform-express's `FileInterc |
| `@nestjs/platform-fastify` | `FilesInterceptor` | `(fieldName: string, maxCount?: number \| undefined, localOptions?: MultipartOptions \| undefined) => Type<NestInterceptor<any, any>>` | Accepts up to `maxCount` files in `fieldName` and exposes them as an array in `req.files` (`@UploadedFiles()`). The Fastify counterpart of platform-express's `FilesInterceptor`. |
| `@nestjs/platform-fastify` | `NoFilesInterceptor` | `(localOptions?: MultipartOptions \| undefined) => Type<NestInterceptor<any, any>>` | Accepts text fields only (exposed in `req.body`); any file fails the request with a 400. The Fastify counterpart of platform-express's `NoFilesInterceptor`. |
| `@nestjs/platform-fastify` | `diskStorage` | `(options?: DiskStorageOptions \| undefined) => MultipartStorageEngine` | Writes each file to disk, with multer's `diskStorage` defaults and file shape (`destination`, `filename`, `path`, `size`). |
| `@nestjs/platform-fastify` | `memoryStorage` | `() => MultipartStorageEngine` | Buffers each file into `file.buffer`. The default storage engine, as in multer. |
| `@nestjs/platform-fastify/multipart` | `AnyFilesInterceptor` | `(localOptions?: MultipartOptions \| undefined) => Type<NestInterceptor<any, any>>` | Accepts every file, in any field, and exposes them as an array in `req.files` (`@UploadedFiles()`). The Fastify counterpart of platform-express's `AnyFilesInterceptor`. |
| `@nestjs/platform-fastify/multipart` | `FileFieldsInterceptor` | `(uploadFields: MultipartField[], localOptions?: MultipartOptions \| undefined) => Type<NestInterceptor<any, any>>` | Accepts files in each of `uploadFields` and exposes them grouped by field name in `req.files` (`@UploadedFiles()`). The Fastify counterpart of platform-express's `FileFieldsInterce |
| `@nestjs/platform-fastify/multipart` | `FileStreamInterceptor` | `(fieldName: string, localOptions?: Omit<MultipartOptions, "dest" \| "storage"> \| undefined) => Type<NestInterceptor<any, any>>` | Hands the route handler a single file in `fieldName` as a stream (`req.file.stream`, see `MultipartFileStream`), without buffering it or writing it to disk. Fastify only; there is  |
| `@nestjs/platform-fastify/multipart` | `FileInterceptor` | `(fieldName: string, localOptions?: MultipartOptions \| undefined) => Type<NestInterceptor<any, any>>` | Accepts a single file in `fieldName` and exposes it as `req.file` (`@UploadedFile()`), with the text fields in `req.body`. The Fastify counterpart of platform-express's `FileInterc |
| `@nestjs/platform-fastify/multipart` | `FilesInterceptor` | `(fieldName: string, maxCount?: number \| undefined, localOptions?: MultipartOptions \| undefined) => Type<NestInterceptor<any, any>>` | Accepts up to `maxCount` files in `fieldName` and exposes them as an array in `req.files` (`@UploadedFiles()`). The Fastify counterpart of platform-express's `FilesInterceptor`. |
| `@nestjs/platform-fastify/multipart` | `NoFilesInterceptor` | `(localOptions?: MultipartOptions \| undefined) => Type<NestInterceptor<any, any>>` | Accepts text fields only (exposed in `req.body`); any file fails the request with a 400. The Fastify counterpart of platform-express's `NoFilesInterceptor`. |
| `@nestjs/platform-fastify/multipart` | `diskStorage` | `(options?: DiskStorageOptions \| undefined) => MultipartStorageEngine` | Writes each file to disk, with multer's `diskStorage` defaults and file shape (`destination`, `filename`, `path`, `size`). |
| `@nestjs/platform-fastify/multipart` | `memoryStorage` | `() => MultipartStorageEngine` | Buffers each file into `file.buffer`. The default storage engine, as in multer. |

## Exported Classes & Constructors

| Subpath | Class | Constructor Signature | Key Members | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `@nestjs/platform-fastify` | `FastifyAdapter` | `(instanceOrOptions?: TInstance \| FastifyHttp2Options<any, FastifyBaseLogger> \| FastifyHttp2SecureOptions<any...) => FastifyAdapter<TServer, TRawRequest, TRawResponse, TRequest, TReply, TInstance>` | `TServer`, `TRawRequest`, `TRawResponse`, `TRequest`, `TReply`, `TInstance`, `logger`, `instance`, `openConnections`, `isClosing`, `isShuttingDown`, `return503OnClosing`, `registeredContentTypes`, `onRequestHook`, `onResponseHook` | — |
| `@nestjs/platform-fastify` | `MultipartModule` | `() => MultipartModule` | — | Provides default options for every upload interceptor in the importing module. The Fastify counterpart of platform-express's `MulterModule`. It does not configure the `@fastify/mul |
| `@nestjs/platform-fastify/multipart` | `MultipartModule` | `() => MultipartModule` | — | Provides default options for every upload interceptor in the importing module. The Fastify counterpart of platform-express's `MulterModule`. It does not configure the `@fastify/mul |

## Options, Config Variables & Exported Types

| Subpath | Type / Interface | Key Fields / Properties |
| :--- | :--- | :--- |
| `@nestjs/platform-fastify` | `NestFastifyApplication` | — |
| `@nestjs/platform-fastify` | `NestFastifyBodyParserOptions` | — |
| `@nestjs/platform-fastify` | `NestFastifyListenOptions` | — |
| `@nestjs/platform-fastify` | `MultipartModuleOptions` | — |
| `@nestjs/platform-fastify` | `MultipartOptionsFactory` | — |
| `@nestjs/platform-fastify` | `MultipartModuleAsyncOptions` | — |
| `@nestjs/platform-fastify` | `UploadedMultipartFile` | A stored upload, in the shape multer produces (`Express.Multer.File`), so `@UploadedFile()`, `ParseFilePipe` and the built-in file validators work unchanged. Memory storage sets `b |
| `@nestjs/platform-fastify` | `IncomingMultipartFile` | What a storage engine and `fileFilter` see before the file is stored. |
| `@nestjs/platform-fastify` | `MultipartFileStream` | The file `FileStreamInterceptor` hands to the route handler. Its size is not known up front. |
| `@nestjs/platform-fastify` | `MultipartStorageEngine` | multer's storage engine contract (`_handleFile` / `_removeFile`), kept as-is so existing multer storage engines can be passed as `storage`. |
| `@nestjs/platform-fastify` | `MultipartLimits` | Same keys as platform-express's `MulterLimits`. Limits that are not set, or set to `null` or `undefined`, fall back to the limits of `MultipartModule`, then to the options `@fastif |
| `@nestjs/platform-fastify` | `MultipartOptions` | Same keys and semantics as platform-express's `MulterOptions`, so option objects can be moved between adapters as-is. |
| `@nestjs/platform-fastify` | `MultipartField` | — |
| `@nestjs/platform-fastify` | `DiskStorageOptions` | — |
| `@nestjs/platform-fastify/multipart` | `MultipartModuleOptions` | — |
| `@nestjs/platform-fastify/multipart` | `MultipartOptionsFactory` | — |
| `@nestjs/platform-fastify/multipart` | `MultipartModuleAsyncOptions` | — |
| `@nestjs/platform-fastify/multipart` | `UploadedMultipartFile` | A stored upload, in the shape multer produces (`Express.Multer.File`), so `@UploadedFile()`, `ParseFilePipe` and the built-in file validators work unchanged. Memory storage sets `b |
| `@nestjs/platform-fastify/multipart` | `IncomingMultipartFile` | What a storage engine and `fileFilter` see before the file is stored. |
| `@nestjs/platform-fastify/multipart` | `MultipartFileStream` | The file `FileStreamInterceptor` hands to the route handler. Its size is not known up front. |
| `@nestjs/platform-fastify/multipart` | `MultipartStorageEngine` | multer's storage engine contract (`_handleFile` / `_removeFile`), kept as-is so existing multer storage engines can be passed as `storage`. |
| `@nestjs/platform-fastify/multipart` | `MultipartLimits` | Same keys as platform-express's `MulterLimits`. Limits that are not set, or set to `null` or `undefined`, fall back to the limits of `MultipartModule`, then to the options `@fastif |
| `@nestjs/platform-fastify/multipart` | `MultipartOptions` | Same keys and semantics as platform-express's `MulterOptions`, so option objects can be moved between adapters as-is. |
| `@nestjs/platform-fastify/multipart` | `MultipartField` | — |
| `@nestjs/platform-fastify/multipart` | `DiskStorageOptions` | — |

## Deprecations & Latest Approach

- No `@deprecated` JSDoc markers were found in the scanned `.d.ts` declarations for this installed version.
