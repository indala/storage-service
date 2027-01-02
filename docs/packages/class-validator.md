# `class-validator`

- **Installed Version**: `0.15.1` (`package.json` range: `^0.15.1`)
- **Dependency Type**: `dependency`
- **Description**: Decorator-based property validation for classes.
- **License**: `MIT`
- **Project Usage**: Imported in **7** file(s)

## Package Entrypoints & Exports

- **Main**: `./cjs/index.js`
- **Module (ESM)**: `./esm5/index.js`
- **Types**: `./types/index.d.ts`

## Usage in This Repository

- **Imported Subpaths**: `class-validator`
- **Files**:
  - `src/process/dto/process-metadata.dto.spec.ts`
  - `src/process/dto/process-metadata.dto.ts`
  - `src/process/dto/process-path-query.dto.spec.ts`
  - `src/process/dto/process-path-query.dto.ts`
  - `src/process/process.controller.spec.ts`
  - `src/storage/dto/storage-path-query.dto.spec.ts`
  - `src/storage/dto/storage-path-query.dto.ts`

### Imported Symbols Observed

| File | Subpath | Imported Clause |
| :--- | :--- | :--- |
| `src/process/dto/process-metadata.dto.spec.ts` | `class-validator` | `{ validate }` |
| `src/process/dto/process-metadata.dto.ts` | `class-validator` | `{ ArrayMinSize, IsArray, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, Matches, MaxLe` |
| `src/process/dto/process-path-query.dto.spec.ts` | `class-validator` | `{ validate }` |
| `src/process/dto/process-path-query.dto.ts` | `class-validator` | `{ IsNotEmpty, IsOptional, IsString, Matches, MaxLength, }` |
| `src/process/process.controller.spec.ts` | `class-validator` | `{ validate }` |
| `src/storage/dto/storage-path-query.dto.spec.ts` | `class-validator` | `{ validate }` |
| `src/storage/dto/storage-path-query.dto.ts` | `class-validator` | `{ IsNotEmpty, IsString, Matches, MaxLength }` |

## Exported Functions & Hooks

| Subpath | Function / Hook | Arguments & Return Signature | Notes |
| :--- | :--- | :--- | :--- |
| `class-validator` | `validate` | `(object: object, validatorOptions?: ValidatorOptions \| undefined) => Promise<ValidationError[]>` | Validates given object. Validates given object by a given validation schema. |
| `class-validator` | `validateOrReject` | `(object: object, validatorOptions?: ValidatorOptions \| undefined) => Promise<void>` | Validates given object and reject on error. Validates given object by a given validation schema and reject on error. |
| `class-validator` | `validateSync` | `(object: object, validatorOptions?: ValidatorOptions \| undefined) => ValidationError[]` | Performs sync validation of the given object. Note that this method completely ignores async validations. If you want to properly perform validation you need to call validate metho |
| `class-validator` | `registerSchema` | `(schema: ValidationSchema) => void` | Registers a new validation schema. |
| `class-validator` | `useContainer` | `(iocContainer: { get(someClass: any): any; }, options?: UseContainerOptions \| undefined) => void` | Sets container to be used by this library. |
| `class-validator` | `getFromContainer` | `(someClass: Function \| (new (...args: any[]) => T)) => T` | Gets the IOC container used by this library. |
| `class-validator` | `Allow` | `(validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | If object has both allowed and not allowed properties a validation error will be thrown. |
| `class-validator` | `isDefined` | `(value: T \| null \| undefined) => boolean` | Checks if value is defined (!== undefined, !== null). |
| `class-validator` | `IsDefined` | `(validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | Checks if value is defined (!== undefined, !== null). |
| `class-validator` | `IsOptional` | `(validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | Checks if value is missing and if so, ignores all validators. |
| `class-validator` | `ValidatorConstraint` | `(options?: { name?: string \| undefined; async?: boolean \| undefined; } \| undefined) => (target: Function) => void` | Registers custom validator class. |
| `class-validator` | `Validate` | `(constraintClass: Function, validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | Performs validation based on the given custom validation class. Validation class must be decorated with ValidatorConstraint decorator. |
| `class-validator` | `buildMessage` | `(impl: (eachPrefix: string, args?: ValidationArguments \| undefined) => string, validationOptions?: ValidationOptions \| undefined) => (validationArguments?: ValidationArguments \| undefined) => string` | — |
| `class-validator` | `ValidateBy` | `(options: ValidateByOptions, validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | — |
| `class-validator` | `ValidateIf` | `(condition: (object: any, value: any) => boolean, validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | Ignores the other validators on a property when the provided condition function returns false. |
| `class-validator` | `ValidateNested` | `(validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | Objects / object arrays marked with this decorator will also be validated. |
| `class-validator` | `ValidatePromise` | `(validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | Resolve promise before validation |
| `class-validator` | `isLatLong` | `(value: string) => boolean` | Checks if a value is string in format a "latitude,longitude". |
| `class-validator` | `IsLatLong` | `(validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | Checks if a value is string in format a "latitude,longitude". |
| `class-validator` | `isLatitude` | `(value: string) => boolean` | Checks if a given value is a latitude. |
| `class-validator` | `IsLatitude` | `(validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | Checks if a given value is a latitude. |
| `class-validator` | `isLongitude` | `(value: string) => boolean` | Checks if a given value is a longitude. |
| `class-validator` | `IsLongitude` | `(validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | Checks if a given value is a longitude. |
| `class-validator` | `equals` | `(value: unknown, comparison: unknown) => boolean` | Checks if value matches ("===") the comparison. |
| `class-validator` | `Equals` | `(comparison: any, validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | Checks if value matches ("===") the comparison. |
| `class-validator` | `notEquals` | `(value: unknown, comparison: unknown) => boolean` | Checks if value does not match ("!==") the comparison. |
| `class-validator` | `NotEquals` | `(comparison: any, validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | Checks if value does not match ("!==") the comparison. |
| `class-validator` | `isEmpty` | `(value: unknown) => boolean` | Checks if given value is empty (=== '', === null, === undefined). |
| `class-validator` | `IsEmpty` | `(validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | Checks if given value is empty (=== '', === null, === undefined). |
| `class-validator` | `isNotEmpty` | `(value: unknown) => boolean` | Checks if given value is not empty (!== '', !== null, !== undefined). |
| `class-validator` | `IsNotEmpty` | `(validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | Checks if given value is not empty (!== '', !== null, !== undefined). |
| `class-validator` | `isIn` | `(value: unknown, possibleValues: readonly unknown[]) => boolean` | Checks if given value is in a array of allowed values. |
| `class-validator` | `IsIn` | `(values: readonly any[], validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | Checks if given value is in a array of allowed values. |
| `class-validator` | `isNotIn` | `(value: unknown, possibleValues: readonly unknown[]) => boolean` | Checks if given value not in a array of allowed values. |
| `class-validator` | `IsNotIn` | `(values: readonly any[], validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | Checks if given value not in a array of allowed values. |
| `class-validator` | `isDivisibleBy` | `(value: unknown, num: number) => boolean` | Checks if value is a number that's divisible by another. |
| `class-validator` | `IsDivisibleBy` | `(num: number, validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | Checks if value is a number that's divisible by another. |
| `class-validator` | `isPositive` | `(value: unknown) => boolean` | Checks if the value is a positive number greater than zero. |
| `class-validator` | `IsPositive` | `(validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | Checks if the value is a positive number greater than zero. |
| `class-validator` | `isNegative` | `(value: unknown) => boolean` | Checks if the value is a negative number smaller than zero. |
| `class-validator` | `IsNegative` | `(validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | Checks if the value is a negative number smaller than zero. |
| `class-validator` | `max` | `(num: unknown, max: number) => boolean` | Checks if the first number is less than or equal to the second. |
| `class-validator` | `Max` | `(maxValue: number, validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | Checks if the value is less than or equal to the allowed maximum value. |
| `class-validator` | `min` | `(num: unknown, min: number) => boolean` | Checks if the first number is greater than or equal to the second. |
| `class-validator` | `Min` | `(minValue: number, validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | Checks if the value is greater than or equal to the allowed minimum value. |
| `class-validator` | `minDate` | `(date: unknown, minDate: Date \| (() => Date)) => boolean` | Checks if the value is a date that's after the specified date. |
| `class-validator` | `MinDate` | `(date: Date \| (() => Date), validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | Checks if the value is a date that's after the specified date. |
| `class-validator` | `maxDate` | `(date: unknown, maxDate: Date \| (() => Date)) => boolean` | Checks if the value is a date that's before the specified date. |
| `class-validator` | `MaxDate` | `(date: Date \| (() => Date), validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | Checks if the value is a date that's before the specified date. |
| `class-validator` | `contains` | `(value: unknown, seed: string) => boolean` | Checks if the string contains the seed. If given value is not a string, then it returns false. |
| `class-validator` | `Contains` | `(seed: string, validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | Checks if the string contains the seed. If given value is not a string, then it returns false. |
| `class-validator` | `notContains` | `(value: unknown, seed: string) => boolean` | Checks if the string does not contain the seed. If given value is not a string, then it returns false. |
| `class-validator` | `NotContains` | `(seed: string, validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | Checks if the string does not contain the seed. If given value is not a string, then it returns false. |
| `class-validator` | `isAlpha` | `(value: unknown, locale?: any) => boolean` | Checks if the string contains only letters (a-zA-Z). If given value is not a string, then it returns false. |
| `class-validator` | `IsAlpha` | `(locale?: any, validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | Checks if the string contains only letters (a-zA-Z). If given value is not a string, then it returns false. |
| `class-validator` | `isAlphanumeric` | `(value: unknown, locale?: any) => boolean` | Checks if the string contains only letters and numbers. If given value is not a string, then it returns false. |
| `class-validator` | `IsAlphanumeric` | `(locale?: any, validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | Checks if the string contains only letters and numbers. If given value is not a string, then it returns false. |
| `class-validator` | `isDecimal` | `(value: unknown, options?: any) => boolean` | Checks if the string is a valid decimal. If given value is not a string, then it returns false. |
| `class-validator` | `IsDecimal` | `(options?: any, validationOptions?: ValidationOptions \| undefined) => PropertyDecorator` | Checks if the string is a valid decimal. If given value is not a string, then it returns false. |
| `class-validator` | `isAscii` | `(value: unknown) => boolean` | Checks if the string contains ASCII chars only. If given value is not a string, then it returns false. |

_Showing first 60 of 230 exported functions._

## Exported Classes & Constructors

| Subpath | Class | Constructor Signature | Key Members | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `class-validator` | `ValidationError` | `() => ValidationError` | `target`, `property`, `value`, `constraints`, `children`, `contexts`, `toString` | Validation error description. |
| `class-validator` | `ValidationTypes` | `() => ValidationTypes` | — | Validation types. |
| `class-validator` | `Validator` | `() => Validator` | `validate`, `validateOrReject`, `validateSync`, `coreValidate` | Validator performs validation of the given object based on its metadata. |
| `class-validator` | `MetadataStorage` | `() => MetadataStorage` | `validationMetadatas`, `constraintMetadatas`, `hasValidationMetaData`, `addValidationSchema`, `addValidationMetadata`, `addConstraintMetadata`, `groupByPropertyName`, `getTargetValidationMetadatas`, `getTargetValidatorConstraints` | Storage all metadatas. |

## Exported Variables, Constants & Components

| Subpath | Export Name | Type / Value Shape | Notes |
| :--- | :--- | :--- | :--- |
| `class-validator` | `IS_DEFINED` | `string` | — |
| `class-validator` | `IS_OPTIONAL` | `"isOptional"` | — |
| `class-validator` | `IS_LATLONG` | `"isLatLong"` | — |
| `class-validator` | `IS_LATITUDE` | `"isLatitude"` | — |
| `class-validator` | `IS_LONGITUDE` | `"isLongitude"` | — |
| `class-validator` | `EQUALS` | `"equals"` | — |
| `class-validator` | `NOT_EQUALS` | `"notEquals"` | — |
| `class-validator` | `IS_EMPTY` | `"isEmpty"` | — |
| `class-validator` | `IS_NOT_EMPTY` | `"isNotEmpty"` | — |
| `class-validator` | `IS_IN` | `"isIn"` | — |
| `class-validator` | `IS_NOT_IN` | `"isNotIn"` | — |
| `class-validator` | `IS_DIVISIBLE_BY` | `"isDivisibleBy"` | — |
| `class-validator` | `IS_POSITIVE` | `"isPositive"` | — |
| `class-validator` | `IS_NEGATIVE` | `"isNegative"` | — |
| `class-validator` | `MAX` | `"max"` | — |
| `class-validator` | `MIN` | `"min"` | — |
| `class-validator` | `MIN_DATE` | `"minDate"` | — |
| `class-validator` | `MAX_DATE` | `"maxDate"` | — |
| `class-validator` | `CONTAINS` | `"contains"` | — |
| `class-validator` | `NOT_CONTAINS` | `"notContains"` | — |
| `class-validator` | `IS_ALPHA` | `"isAlpha"` | — |
| `class-validator` | `IS_ALPHANUMERIC` | `"isAlphanumeric"` | — |
| `class-validator` | `IS_DECIMAL` | `"isDecimal"` | — |
| `class-validator` | `IS_ASCII` | `"isAscii"` | — |
| `class-validator` | `IS_BASE64` | `"isBase64"` | — |
| `class-validator` | `IS_BYTE_LENGTH` | `"isByteLength"` | — |
| `class-validator` | `IS_CREDIT_CARD` | `"isCreditCard"` | — |
| `class-validator` | `IS_CURRENCY` | `"isCurrency"` | — |
| `class-validator` | `IS_EMAIL` | `"isEmail"` | — |
| `class-validator` | `IS_FQDN` | `"isFqdn"` | — |
| `class-validator` | `IS_FULL_WIDTH` | `"isFullWidth"` | — |
| `class-validator` | `IS_HALF_WIDTH` | `"isHalfWidth"` | — |
| `class-validator` | `IS_VARIABLE_WIDTH` | `"isVariableWidth"` | — |
| `class-validator` | `IS_HEX_COLOR` | `"isHexColor"` | — |
| `class-validator` | `IS_HEXADECIMAL` | `"isHexadecimal"` | — |
| `class-validator` | `IS_MAC_ADDRESS` | `"isMacAddress"` | — |
| `class-validator` | `IS_IP` | `"isIp"` | — |
| `class-validator` | `IS_PORT` | `"isPort"` | — |
| `class-validator` | `IS_ISBN` | `"isIsbn"` | — |
| `class-validator` | `IS_ISIN` | `"isIsin"` | — |
| `class-validator` | `IS_ISO8601` | `"isIso8601"` | — |
| `class-validator` | `IS_JSON` | `"isJson"` | — |
| `class-validator` | `IS_JWT` | `"isJwt"` | — |
| `class-validator` | `IS_LOWERCASE` | `"isLowercase"` | — |
| `class-validator` | `IS_MOBILE_PHONE` | `"isMobilePhone"` | — |
| `class-validator` | `IS_ISO31661_ALPHA_2` | `"isISO31661Alpha2"` | — |
| `class-validator` | `IS_ISO31661_ALPHA_3` | `"isISO31661Alpha3"` | — |
| `class-validator` | `IS_ISO31661_NUMERIC` | `"isISO31661Numeric"` | — |
| `class-validator` | `IS_MONGO_ID` | `"isMongoId"` | — |
| `class-validator` | `IS_MULTIBYTE` | `"isMultibyte"` | — |

_Showing first 50 of 107 exported variables/components._

## Options, Config Variables & Exported Types

| Subpath | Type / Interface | Key Fields / Properties |
| :--- | :--- | :--- |
| `class-validator` | `UseContainerOptions` | Container options. |
| `class-validator` | `ValidateByOptions` | — |
| `class-validator` | `IsIpVersion` | — |
| `class-validator` | `IsISBNVersion` | — |
| `class-validator` | `IsUUIDVersion` | — |
| `class-validator` | `IsStrongPasswordOptions` | Options to be passed to IsStrongPassword decorator. |
| `class-validator` | `IsNumberOptions` | Options to be passed to IsNumber decorator. |
| `class-validator` | `ArrayUniqueIdentifier` | — |
| `class-validator` | `ValidationOptions` | Options used to pass to validation decorators. |
| `class-validator` | `ValidatorConstraintInterface` | Custom validators must implement this interface to provide custom validation logic. |
| `class-validator` | `ValidatorOptions` | Options passed to validator during validation. |
| `class-validator` | `ValidationArguments` | Arguments being sent to message builders - user can create message either by simply returning a string, either by returning a function that accepts MessageArguments and returns a m |
| `class-validator` | `ValidationSchema` | Validation schema is a decorator-free way of validation of your objects. Also using validation schemas makes this library to be easily used with es6/es5. |
| `class-validator` | `ValidationDecoratorOptions` | — |

## Deprecations & Latest Approach

- No `@deprecated` JSDoc markers were found in the scanned `.d.ts` declarations for this installed version.
