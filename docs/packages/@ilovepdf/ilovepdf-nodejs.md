# `@ilovepdf/ilovepdf-nodejs`

- **Installed Version**: `0.3.1` (`package.json` range: `^0.3.1`)
- **Dependency Type**: `dependency`
- **Description**: ILovePDF Api - NodeJS Library
- **License**: `MIT`
- **Project Usage**: Imported in **1** file(s)

## Package Entrypoints & Exports

- **Main**: `index.js`

## Usage in This Repository

- **Imported Subpaths**: `@ilovepdf/ilovepdf-nodejs`, `@ilovepdf/ilovepdf-nodejs/ILovePDFFile`
- **Files**:
  - `src/process/process.service.ts`

### Imported Symbols Observed

| File | Subpath | Imported Clause |
| :--- | :--- | :--- |
| `src/process/process.service.ts` | `@ilovepdf/ilovepdf-nodejs` | `{ StorageService } from '../storage/storage.service'; import ILovePDFApi` |
| `src/process/process.service.ts` | `@ilovepdf/ilovepdf-nodejs/ILovePDFFile` | `ILovePDFFile` |

## Exported Functions & Hooks

_No standalone TypeScript function exports detected at top-level declaration entrypoints (may be CSS, CLI, `@types/*`, default/namespace export, or CJS-only package)._

## Exported Classes & Constructors

| Subpath | Class | Constructor Signature | Key Members | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `@ilovepdf/ilovepdf-nodejs` | `default` | `(publicKey: string, secretKey: string, params?: ILovePDFApiParams \| undefined) => ILovePDFApi` | `auth`, `xhr`, `taskFactory`, `newTask`, `listTasks`, `getSignatureStatus`, `getSignatureList`, `voidSignature`, `increaseSignatureExpirationDays`, `sendReminders`, `downloadOriginalFiles`, `downloadSignedFiles`, `downloadAuditFiles`, `getReceiverInfo`, `fixReceiverEmail` | — |

## Deprecations & Latest Approach

- No `@deprecated` JSDoc markers were found in the scanned `.d.ts` declarations for this installed version.
