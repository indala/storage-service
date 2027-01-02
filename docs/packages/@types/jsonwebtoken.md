# `@types/jsonwebtoken`

- **Installed Version**: `9.0.10` (`package.json` range: `^9.0.10`)
- **Dependency Type**: `devDependency`
- **Description**: TypeScript definitions for jsonwebtoken
- **License**: `MIT`
- **Homepage**: https://github.com/DefinitelyTyped/DefinitelyTyped/tree/master/types/jsonwebtoken
- **Project Usage**: Not directly imported in `src/` (CLI, config, peer, or unused)

## Package Entrypoints & Exports

- **Types**: `index.d.ts`

## Exported Functions & Hooks

| Subpath | Function / Hook | Arguments & Return Signature | Notes |
| :--- | :--- | :--- | :--- |
| `@types/jsonwebtoken` | `sign` | `(payload: string \| object \| Buffer<ArrayBufferLike>, secretOrPrivateKey: string \| ArrayBuffer \| SharedArrayBuffer \| Buffer<ArrayBufferLike> \| KeyObject \| { key:..., options?: SignOptions \| undefined) => string` | Synchronously sign the given payload into a JSON Web Token string payload - Payload to sign, could be an literal, buffer or string secretOrPrivateKey - Either the secret for HMAC a |
| `@types/jsonwebtoken` | `verify` | `(token: string, secretOrPublicKey: string \| ArrayBuffer \| SharedArrayBuffer \| Buffer<ArrayBufferLike> \| KeyObject \| { key:..., options: VerifyOptions & { complete: true; }) => Jwt` | Synchronously verify given token using a secret or a public key to get a decoded token token - JWT string to verify secretOrPublicKey - Either the secret for HMAC algorithms, or th |
| `@types/jsonwebtoken` | `decode` | `(token: string, options: DecodeOptions & { complete: true; }) => Jwt \| null` | Returns the decoded payload without verifying if the signature is valid. token - JWT string to decode [options] - Options for decoding returns - The decoded Token |

## Exported Classes & Constructors

| Subpath | Class | Constructor Signature | Key Members | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `@types/jsonwebtoken` | `JsonWebTokenError` | `(message: string, error?: Error \| undefined) => JsonWebTokenError` | `inner` | — |
| `@types/jsonwebtoken` | `TokenExpiredError` | `(message: string, expiredAt: Date) => TokenExpiredError` | `expiredAt` | — |
| `@types/jsonwebtoken` | `NotBeforeError` | `(message: string, date: Date) => NotBeforeError` | `date` | Thrown if current time is before the nbf claim. |

## Options, Config Variables & Exported Types

| Subpath | Type / Interface | Key Fields / Properties |
| :--- | :--- | :--- |
| `@types/jsonwebtoken` | `SignOptions` | — |
| `@types/jsonwebtoken` | `VerifyOptions` | — |
| `@types/jsonwebtoken` | `DecodeOptions` | — |
| `@types/jsonwebtoken` | `VerifyErrors` | — |
| `@types/jsonwebtoken` | `VerifyCallback` | — |
| `@types/jsonwebtoken` | `SignCallback` | — |
| `@types/jsonwebtoken` | `JwtHeader` | — |
| `@types/jsonwebtoken` | `JwtPayload` | — |
| `@types/jsonwebtoken` | `Jwt` | — |
| `@types/jsonwebtoken` | `Algorithm` | — |
| `@types/jsonwebtoken` | `SigningKeyCallback` | — |
| `@types/jsonwebtoken` | `GetPublicKeyOrSecret` | — |
| `@types/jsonwebtoken` | `PublicKey` | — |
| `@types/jsonwebtoken` | `PrivateKey` | — |
| `@types/jsonwebtoken` | `Secret` | — |

## Deprecations & Latest Approach

- No `@deprecated` JSDoc markers were found in the scanned `.d.ts` declarations for this installed version.
