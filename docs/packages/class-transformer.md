# `class-transformer`

- **Installed Version**: `0.5.1` (`package.json` range: `^0.5.1`)
- **Dependency Type**: `dependency`
- **Description**: Proper decorator-based transformation / serialization / deserialization of plain javascript objects to class constructors
- **License**: `MIT`
- **Project Usage**: Imported in **5** file(s)

## Package Entrypoints & Exports

- **Main**: `./cjs/index.js`
- **Module (ESM)**: `./esm5/index.js`
- **Types**: `./types/index.d.ts`

## Usage in This Repository

- **Imported Subpaths**: `class-transformer`
- **Files**:
  - `src/process/dto/process-metadata.dto.spec.ts`
  - `src/process/dto/process-metadata.dto.ts`
  - `src/process/dto/process-path-query.dto.spec.ts`
  - `src/process/process.controller.spec.ts`
  - `src/storage/dto/storage-path-query.dto.spec.ts`

### Imported Symbols Observed

| File | Subpath | Imported Clause |
| :--- | :--- | :--- |
| `src/process/dto/process-metadata.dto.spec.ts` | `class-transformer` | `{ plainToInstance }` |
| `src/process/dto/process-metadata.dto.ts` | `class-transformer` | `{ Type }` |
| `src/process/dto/process-path-query.dto.spec.ts` | `class-transformer` | `{ plainToInstance }` |
| `src/process/process.controller.spec.ts` | `class-transformer` | `{ plainToInstance }` |
| `src/storage/dto/storage-path-query.dto.spec.ts` | `class-transformer` | `{ plainToInstance }` |

## Exported Functions & Hooks

| Subpath | Function / Hook | Arguments & Return Signature | Notes |
| :--- | :--- | :--- | :--- |
| `class-transformer` | `classToPlain` | `(object: T, options?: ClassTransformOptions \| undefined) => Record<string, any>` | **DEPRECATED**: Function name changed, use the `instanceToPlain` method instead. |
| `class-transformer` | `instanceToPlain` | `(object: T, options?: ClassTransformOptions \| undefined) => Record<string, any>` | Converts class (constructor) object to plain (literal) object. Also works with arrays. |
| `class-transformer` | `classToPlainFromExist` | `(object: T, plainObject: Record<string, any>, options?: ClassTransformOptions \| undefined) => Record<string, any>` | **DEPRECATED**: This function is being removed. |
| `class-transformer` | `plainToClass` | `(cls: ClassConstructor<T>, plain: V[], options?: ClassTransformOptions \| undefined) => T[]` | **DEPRECATED**: Function name changed, use the `plainToInstance` method instead. |
| `class-transformer` | `plainToInstance` | `(cls: ClassConstructor<T>, plain: V[], options?: ClassTransformOptions \| undefined) => T[]` | Converts plain (literal) object to class (constructor) object. Also works with arrays. |
| `class-transformer` | `plainToClassFromExist` | `(clsObject: T[], plain: V[], options?: ClassTransformOptions \| undefined) => T[]` | **DEPRECATED**: This function is being removed. The current implementation is incorrect as it modifies the source object. |
| `class-transformer` | `instanceToInstance` | `(object: T, options?: ClassTransformOptions \| undefined) => T` | Converts class (constructor) object to new class (constructor) object. Also works with arrays. |
| `class-transformer` | `classToClassFromExist` | `(object: T, fromObject: T, options?: ClassTransformOptions \| undefined) => T` | **DEPRECATED**: This function is being removed. The current implementation is incorrect as it modifies the source object. |
| `class-transformer` | `serialize` | `(object: T, options?: ClassTransformOptions \| undefined) => string` | **DEPRECATED**: This function is being removed. Please use ``` JSON.stringify(instanceToPlain(object, options)) ``` |
| `class-transformer` | `deserialize` | `(cls: ClassConstructor<T>, json: string, options?: ClassTransformOptions \| undefined) => T` | **DEPRECATED**: This function is being removed. Please use the following instead: ``` instanceToClass(cls, JSON.parse(json), options) ``` |
| `class-transformer` | `deserializeArray` | `(cls: ClassConstructor<T>, json: string, options?: ClassTransformOptions \| undefined) => T[]` | **DEPRECATED**: This function is being removed. Please use the following instead: ``` JSON.parse(json).map(value => instanceToClass(cls, value, options)) ``` |
| `class-transformer` | `Exclude` | `(options?: ExcludeOptions \| undefined) => PropertyDecorator & ClassDecorator` | Marks the given class or property as excluded. By default the property is excluded in both constructorToPlain and plainToConstructor transformations. It can be limited to only one  |
| `class-transformer` | `Expose` | `(options?: ExposeOptions \| undefined) => PropertyDecorator & ClassDecorator` | Marks the given class or property as included. By default the property is included in both constructorToPlain and plainToConstructor transformations. It can be limited to only one  |
| `class-transformer` | `TransformInstanceToInstance` | `(params?: ClassTransformOptions \| undefined) => MethodDecorator` | Return the class instance only with the exposed properties. Can be applied to functions and getters/setters only. |
| `class-transformer` | `TransformInstanceToPlain` | `(params?: ClassTransformOptions \| undefined) => MethodDecorator` | Transform the object from class to plain object and return only with the exposed properties. Can be applied to functions and getters/setters only. |
| `class-transformer` | `TransformPlainToInstance` | `(classType: ClassConstructor<any>, params?: ClassTransformOptions \| undefined) => MethodDecorator` | Return the class instance only with the exposed properties. Can be applied to functions and getters/setters only. |
| `class-transformer` | `Transform` | `(transformFn: (params: TransformFnParams) => any, options?: TransformOptions \| undefined) => PropertyDecorator` | Defines a custom logic for value transformation. Can be applied to properties only. |
| `class-transformer` | `Type` | `(typeFunction?: ((type?: TypeHelpOptions \| undefined) => Function) \| undefined, options?: TypeOptions \| undefined) => PropertyDecorator` | Specifies a type of the property. The given TypeFunction can return a constructor. A discriminator can be given in the options. Can be applied to properties only. |

## Exported Classes & Constructors

| Subpath | Class | Constructor Signature | Key Members | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `class-transformer` | `ClassTransformer` | `() => ClassTransformer` | `instanceToPlain`, `classToPlainFromExist`, `plainToInstance`, `plainToClassFromExist`, `instanceToInstance`, `classToClassFromExist`, `serialize`, `deserialize`, `deserializeArray` | — |

## Options, Config Variables & Exported Types

| Subpath | Type / Interface | Key Fields / Properties |
| :--- | :--- | :--- |
| `class-transformer` | `ExposeOptions` | Possible transformation options for the |
| `class-transformer` | `ExcludeOptions` | Possible transformation options for the |
| `class-transformer` | `TransformOptions` | Possible transformation options for the |
| `class-transformer` | `DiscriminatorDescriptor` | Discriminator object containing the type information to select a proper type during transformation when a discriminator property is provided. |
| `class-transformer` | `TypeOptions` | Possible transformation options for the |
| `class-transformer` | `ExcludeMetadata` | This object represents metadata assigned to a property via the |
| `class-transformer` | `ExposeMetadata` | This object represents metadata assigned to a property via the |
| `class-transformer` | `TransformMetadata` | This object represents metadata assigned to a property via the |
| `class-transformer` | `TransformFnParams` | — |
| `class-transformer` | `TypeMetadata` | This object represents metadata assigned to a property via the |
| `class-transformer` | `ClassConstructor` | — |
| `class-transformer` | `ClassTransformOptions` | Options to be passed during transformation. |
| `class-transformer` | `TargetMap` | Allows to specify a map of Types in the object without using |
| `class-transformer` | `TypeHelpOptions` | — |
| `class-transformer` | `TransformationType` | `PLAIN_TO_CLASS`, `CLASS_TO_PLAIN`, `CLASS_TO_CLASS` |

## Deprecations & Latest Approach

The following `@deprecated` symbols/options were detected in the installed declarations:

- **`classToPlain`** (`class-transformer`): Function name changed, use the `instanceToPlain` method instead.
- **`classToPlainFromExist`** (`class-transformer`): This function is being removed.
- **`plainToClass`** (`class-transformer`): Function name changed, use the `plainToInstance` method instead.
- **`plainToClassFromExist`** (`class-transformer`): This function is being removed. The current implementation is incorrect as it modifies the source object.
- **`classToClassFromExist`** (`class-transformer`): This function is being removed. The current implementation is incorrect as it modifies the source object.
- **`serialize`** (`class-transformer`): This function is being removed. Please use ``` JSON.stringify(instanceToPlain(object, options)) ```
- **`deserialize`** (`class-transformer`): This function is being removed. Please use the following instead: ``` instanceToClass(cls, JSON.parse(json), options) ```
- **`deserializeArray`** (`class-transformer`): This function is being removed. Please use the following instead: ``` JSON.parse(json).map(value => instanceToClass(cls, value, options)) ```
- **`(declaration)`** (`types/index.d.ts`): * @deprecated Function name changed, use the `instanceToPlain` method instead. */ export declare function classToPlain<T>(object: T, options?: ClassTransformOptions): Record<string, any>;
- **`(declaration)`** (`types/index.d.ts`): * @deprecated This function is being removed. */ export declare function classToPlainFromExist<T>(object: T, plainObject: Record<string, any>, options?: ClassTransformOptions): Record<string, any>;
- **`(declaration)`** (`types/index.d.ts`): * @deprecated Function name changed, use the `plainToInstance` method instead. */ export declare function plainToClass<T, V>(cls: ClassConstructor<T>, plain: V[], options?: ClassTransformOptions): T[];
- **`(declaration)`** (`types/index.d.ts`): * @deprecated This function is being removed. The current implementation is incorrect as it modifies the source object. */ export declare function plainToClassFromExist<T, V>(clsObject: T[], plain: V[], options?: ClassTr
- **`(declaration)`** (`types/index.d.ts`): * @deprecated This function is being removed. Please use * ``` * JSON.stringify(instanceToPlain(object, options))
- **`(declaration)`** (`types/index.d.ts`): * @deprecated This function is being removed. Please use the following instead: * ``` * instanceToClass(cls, JSON.parse(json), options)
