# `@types/node`

- **Installed Version**: `26.6.12` (`package.json` range: `^26.6.12`)
- **Dependency Type**: `devDependency`
- **Description**: TypeScript definitions for node
- **License**: `MIT`
- **Homepage**: https://github.com/DefinitelyTyped/DefinitelyTyped/tree/master/types/node
- **Project Usage**: Not directly imported in `src/` (CLI, config, peer, or unused)

## Package Entrypoints & Exports

- **Types**: `index.d.ts`

## Exported Functions & Hooks

_No standalone TypeScript function exports detected at top-level declaration entrypoints (may be CSS, CLI, `@types/*`, default/namespace export, or CJS-only package)._

## Deprecations & Latest Approach

The following `@deprecated` symbols/options were detected in the installed declarations:

- **`(declaration)`** (`buffer.buffer.d.ts`): * @deprecated since v10.0.0 - Use `Buffer.from(string[, encoding])` instead. */ new(str: string, encoding?: BufferEncoding): Buffer<ArrayBuffer>;
- **`(declaration)`** (`buffer.buffer.d.ts`): * @deprecated since v10.0.0 - Use `Buffer.alloc()` instead (also see `Buffer.allocUnsafe()`). */ new(size: number): Buffer<ArrayBuffer>;
- **`(declaration)`** (`buffer.buffer.d.ts`): * @deprecated since v10.0.0 - Use `Buffer.from(array)` instead. */ new(array: ArrayLike<number>): Buffer<ArrayBuffer>;
- **`(declaration)`** (`buffer.buffer.d.ts`): * @deprecated since v10.0.0 - Use `Buffer.from(arrayBuffer[, byteOffset[, length]])` instead. */ new<TArrayBuffer extends ArrayBufferLike = ArrayBuffer>(arrayBuffer: TArrayBuffer): Buffer<TArrayBuffer>;
- **`(declaration)`** (`buffer.buffer.d.ts`): * @deprecated Use `subarray` instead. * @param [start=0] Where the new `Buffer` will start. * @param [end=buf.length] Where the new `Buffer` will end (not inclusive).
- **`(declaration)`** (`buffer.buffer.d.ts`): * @deprecated This is intended for internal use, and will be removed once `@types/node` no longer supports * TypeScript versions earlier than 5.7. */
- **`(declaration)`** (`child_process.d.ts`): /** @deprecated Use `ExecFileOptions` instead. */ interface ExecFileOptionsWithOtherEncoding extends ExecFileOptions {} /**
- **`(declaration)`** (`child_process.d.ts`): /** @deprecated This deprecated alias will be removed in a future version. Use `ExecException` instead. */ interface ExecFileException extends ExecException {} }
- **`(declaration)`** (`cluster.d.ts`): /** @deprecated since v16.0.0 - use isPrimary. */ readonly isMaster: boolean; /**
- **`(declaration)`** (`cluster.d.ts`): /** @deprecated since v16.0.0 - use [`.setupPrimary()`](https://nodejs.org/docs/latest-v26.x/api/cluster.html#clustersetupprimarysettings) instead. */ setupMaster(settings?: ClusterSettings): void; /**
- **`(declaration)`** (`crypto.d.ts`): * @deprecated * @param encoding The `encoding` of the `spkac` string. * @returns The challenge component of the `spkac` data structure,
- **`(declaration)`** (`crypto.d.ts`): * @deprecated * @param encoding The encoding of the spkac string. * @returns The public key component of the `spkac` data structure,
- **`(declaration)`** (`crypto.d.ts`): /** @deprecated This property is deprecated. Please use `crypto.setFips()` and `crypto.getFips()` instead. */ var fips: boolean; interface HashOptions extends TransformOptions {
- **`(declaration)`** (`crypto.d.ts`): /** @deprecated This type will be removed in a future version. Use `BufferEncoding` instead. */ type BinaryToTextEncoding = "base64" \| "base64url" \| "hex" \| "binary"; /** @deprecated This type will be removed in a future
- **`(declaration)`** (`crypto.d.ts`): /** @deprecated This type will be removed in a future version. Use `KeyLike` instead. */ type CipherKey = KeyLike; /** @deprecated This type will be removed in a future version. */
- **`(declaration)`** (`crypto.d.ts`): /** @deprecated This type will be removed in a future version. */ interface RsaPrivateKey { key: KeyLike;
- **`(declaration)`** (`dns.d.ts`): * @deprecated Please use `order` option */ verbatim?: boolean \| undefined;
- **`(declaration)`** (`fs/promises.d.ts`): /** @deprecated This interface will be removed in a future version. Use `import { ReadOptionsWithBuffer } from "node:fs"` instead. */ interface FileReadOptions<T extends NodeJS.ArrayBufferView = Buffer> { /**
- **`(declaration)`** (`fs/promises.d.ts`): * @deprecated Since v10.0.0 * @return Fulfills with `undefined` upon success. */
- **`(declaration)`** (`fs.d.ts`): * @deprecated Since v0.4.7 */ function lchmod(path: PathLike, mode: Mode, callback: NoParamCallback): void;
- **`(declaration)`** (`fs.d.ts`): /** @deprecated */ namespace lchmod { /**
- **`(declaration)`** (`fs.d.ts`): * @deprecated Since v0.4.7 */ function lchmodSync(path: PathLike, mode: Mode): void;
- **`(declaration)`** (`fs.d.ts`): /** @deprecated This orphaned interface will be removed in a future version. */ interface StatSyncFn extends Function { (path: PathLike, options?: undefined): Stats;
- **`(declaration)`** (`fs.d.ts`): /** @deprecated `rmdir()` no longer provides any options. This interface will be removed in a future version. */ // TODO: remove in future major interface RmDirOptions {}
- **`(declaration)`** (`fs.d.ts`): * @deprecated Since v1.0.0 - Use {@link stat} or {@link access} instead. */ function exists(path: PathLike, callback: (exists: boolean) => void): void;
