# `reflect-metadata`

- **Installed Version**: `0.2.2` (`package.json` range: `^0.2.2`)
- **Dependency Type**: `dependency`
- **Description**: Polyfill for Metadata Reflection API
- **License**: `Apache-2.0`
- **Homepage**: http://rbuckton.github.io/reflect-metadata
- **Project Usage**: Imported in **7** file(s)

## Package Entrypoints & Exports

- **Main**: `Reflect.js`
- **Types**: `index.d.ts`
- **Export Subpaths**: `reflect-metadata`, `reflect-metadata/lite`, `reflect-metadata/no-conflict`, `reflect-metadata/Reflect`, `reflect-metadata/Reflect.js`

## Usage in This Repository

- **Imported Subpaths**: `reflect-metadata`
- **Files**:
  - `src/auth/api-key.guard.spec.ts`
  - `src/process/dto/process-metadata.dto.spec.ts`
  - `src/process/grobid/grobid.service.spec.ts`
  - `src/process/process.controller.spec.ts`
  - `src/process/process.service.spec.ts`
  - `src/storage/storage.controller.spec.ts`
  - `src/storage/storage.service.spec.ts`

## Exported Functions & Hooks

| Subpath | Function / Hook | Arguments & Return Signature | Notes |
| :--- | :--- | :--- | :--- |
| `reflect-metadata/no-conflict` | `decorate` | `(decorators: ClassDecorator[], target: Function) => Function` | Applies a set of decorators to a target object. Applies a set of decorators to a property of a target object. |
| `reflect-metadata/no-conflict` | `metadata` | `(metadataKey: any, metadataValue: any) => { (target: Function): void; (target: Object, propertyKey: string \| symbol): v...` | A default metadata decorator factory that can be used on a class, class member, or parameter. |
| `reflect-metadata/no-conflict` | `defineMetadata` | `(metadataKey: any, metadataValue: any, target: Object) => void` | Define a unique metadata entry on the target. |
| `reflect-metadata/no-conflict` | `hasMetadata` | `(metadataKey: any, target: Object) => boolean` | Gets a value indicating whether the target object or its prototype chain has the provided metadata key defined. |
| `reflect-metadata/no-conflict` | `hasOwnMetadata` | `(metadataKey: any, target: Object) => boolean` | Gets a value indicating whether the target object has the provided metadata key defined. |
| `reflect-metadata/no-conflict` | `getMetadata` | `(metadataKey: any, target: Object) => any` | Gets the metadata value for the provided metadata key on the target object or its prototype chain. |
| `reflect-metadata/no-conflict` | `getOwnMetadata` | `(metadataKey: any, target: Object) => any` | Gets the metadata value for the provided metadata key on the target object. |
| `reflect-metadata/no-conflict` | `getMetadataKeys` | `(target: Object) => any[]` | Gets the metadata keys defined on the target object or its prototype chain. |
| `reflect-metadata/no-conflict` | `getOwnMetadataKeys` | `(target: Object) => any[]` | Gets the unique metadata keys defined on the target object. |
| `reflect-metadata/no-conflict` | `deleteMetadata` | `(metadataKey: any, target: Object) => boolean` | Deletes the metadata entry from the target object with the provided key. |

## Deprecations & Latest Approach

- No `@deprecated` JSDoc markers were found in the scanned `.d.ts` declarations for this installed version.
