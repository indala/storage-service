# `jsonwebtoken`

- **Installed Version**: `9.0.3` (`package.json` range: `^9.0.3`)
- **Dependency Type**: `dependency`
- **Description**: JSON Web Token implementation (symmetric and asymmetric)
- **License**: `MIT`
- **Project Usage**: Imported in **1** file(s)

## Package Entrypoints & Exports

- **Main**: `index.js`

## Usage in This Repository

- **Imported Subpaths**: `jsonwebtoken`
- **Files**:
  - `src/chat/chat.gateway.ts`

### Imported Symbols Observed

| File | Subpath | Imported Clause |
| :--- | :--- | :--- |
| `src/chat/chat.gateway.ts` | `jsonwebtoken` | `{ verify }` |

## Exported Functions & Hooks

| Subpath | Function / Hook | Arguments & Return Signature | Notes |
| :--- | :--- | :--- | :--- |
| `jsonwebtoken` | `sign` | `(payload: string \| object \| Buffer<ArrayBufferLike>, secretOrPrivateKey: string \| ArrayBuffer \| SharedArrayBuffer \| Buffer<ArrayBufferLike> \| KeyObject \| { key:..., options?: SignOptions \| undefined) => string` | Synchronously sign the given payload into a JSON Web Token string payload - Payload to sign, could be an literal, buffer or string secretOrPrivateKey - Either the secret for HMAC a |
| `jsonwebtoken` | `verify` | `(token: string, secretOrPublicKey: string \| ArrayBuffer \| SharedArrayBuffer \| Buffer<ArrayBufferLike> \| KeyObject \| { key:..., options: VerifyOptions & { complete: true; }) => Jwt` | Synchronously verify given token using a secret or a public key to get a decoded token token - JWT string to verify secretOrPublicKey - Either the secret for HMAC algorithms, or th |
| `jsonwebtoken` | `decode` | `(token: string, options: DecodeOptions & { complete: true; }) => Jwt \| null` | Returns the decoded payload without verifying if the signature is valid. token - JWT string to decode [options] - Options for decoding returns - The decoded Token |

## Exported Classes & Constructors

| Subpath | Class | Constructor Signature | Key Members | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `jsonwebtoken` | `JsonWebTokenError` | `(message: string, error?: Error \| undefined) => JsonWebTokenError` | `inner` | — |
| `jsonwebtoken` | `TokenExpiredError` | `(message: string, expiredAt: Date) => TokenExpiredError` | `expiredAt` | — |
| `jsonwebtoken` | `NotBeforeError` | `(message: string, date: Date) => NotBeforeError` | `date` | Thrown if current time is before the nbf claim. |

## Options, Config Variables & Exported Types

| Subpath | Type / Interface | Key Fields / Properties |
| :--- | :--- | :--- |
| `jsonwebtoken` | `SignOptions` | — |
| `jsonwebtoken` | `VerifyOptions` | — |
| `jsonwebtoken` | `DecodeOptions` | — |
| `jsonwebtoken` | `VerifyErrors` | — |
| `jsonwebtoken` | `VerifyCallback` | — |
| `jsonwebtoken` | `SignCallback` | — |
| `jsonwebtoken` | `JwtHeader` | — |
| `jsonwebtoken` | `JwtPayload` | — |
| `jsonwebtoken` | `Jwt` | — |
| `jsonwebtoken` | `Algorithm` | — |
| `jsonwebtoken` | `SigningKeyCallback` | — |
| `jsonwebtoken` | `GetPublicKeyOrSecret` | — |
| `jsonwebtoken` | `PublicKey` | — |
| `jsonwebtoken` | `PrivateKey` | — |
| `jsonwebtoken` | `Secret` | — |

## Deprecations & Latest Approach

- No `@deprecated` JSDoc markers were found in the scanned `.d.ts` declarations for this installed version.
