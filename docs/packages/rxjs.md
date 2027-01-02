# `rxjs`

- **Installed Version**: `7.8.2` (`package.json` range: `^7.8.2`)
- **Dependency Type**: `dependency`
- **Description**: Reactive Extensions for modern JavaScript
- **License**: `Apache-2.0`
- **Homepage**: https://rxjs.dev
- **Project Usage**: Not directly imported in `src/` (CLI, config, peer, or unused)

## Package Entrypoints & Exports

- **Main**: `./dist/cjs/index.js`
- **Module (ESM)**: `./dist/esm5/index.js`
- **Types**: `index.d.ts`
- **Export Subpaths**: `rxjs`, `rxjs/ajax`, `rxjs/fetch`, `rxjs/operators`, `rxjs/testing`, `rxjs/webSocket`, `rxjs/internal/*`, `rxjs/package.json`

## Exported Functions & Hooks

| Subpath | Function / Hook | Arguments & Return Signature | Notes |
| :--- | :--- | :--- | :--- |
| `rxjs` | `animationFrames` | `(timestampProvider?: TimestampProvider \| undefined) => Observable<{ timestamp: number; elapsed: number; }>` | An observable of animation frames Emits the amount of time elapsed since subscription and the timestamp on each animation frame. Defaults to milliseconds provided to the requestAni |
| `rxjs` | `pipe` | `() => <T>(x: T) => T` | — |
| `rxjs` | `noop` | `() => void` | — |
| `rxjs` | `identity` | `(x: T) => T` | This function takes one parameter and just returns it. Simply put, this is like `<T>(x: T): T => x`. ## Examples This is useful in some cases when using things like `mergeMap` ```t |
| `rxjs` | `isObservable` | `(obj: any) => boolean` | Tests to see if the object is an RxJS {@link Observable} |
| `rxjs` | `lastValueFrom` | `(source: Observable<T>, config: LastValueFromConfig<D>) => Promise<T \| D>` | — |
| `rxjs` | `firstValueFrom` | `(source: Observable<T>, config: FirstValueFromConfig<D>) => Promise<T \| D>` | — |
| `rxjs` | `bindCallback` | `(callbackFunc: (...args: any[]) => void, resultSelector: (...args: any[]) => any, scheduler?: SchedulerLike \| undefined) => (...args: any[]) => Observable<any>` | — |
| `rxjs` | `bindNodeCallback` | `(callbackFunc: (...args: any[]) => void, resultSelector: (...args: any[]) => any, scheduler?: SchedulerLike \| undefined) => (...args: any[]) => Observable<any>` | — |
| `rxjs` | `combineLatest` | `(arg: T) => Observable<unknown>` | **DEPRECATED**: The `scheduler` parameter will be removed in v8. Use `scheduled` and `combineLatestAll`. Details: https://rxjs.dev/deprecations/scheduler-argument |
| `rxjs` | `concat` | `(...inputs: [...ObservableInputTuple<T>]) => Observable<T[number]>` | — |
| `rxjs` | `connectable` | `(source: ObservableInput<T>, config?: ConnectableConfig<T> \| undefined) => Connectable<T>` | Creates an observable that multicasts once `connect()` is called on it. |
| `rxjs` | `defer` | `(observableFactory: () => R) => Observable<ObservedValueOf<R>>` | Creates an Observable that, on subscribe, calls an Observable factory to make an Observable for each new Observer. <span class="informal">Creates the Observable lazily, that is, on |
| `rxjs` | `empty` | `(scheduler?: SchedulerLike \| undefined) => Observable<never>` | **DEPRECATED**: Replaced with the {@link EMPTY} constant or {@link scheduled } (e.g. `scheduled([], scheduler)`). Will be removed in v8. |
| `rxjs` | `forkJoin` | `(arg: T) => Observable<unknown>` | **DEPRECATED**: Pass an array of sources instead. The rest-parameters signature will be removed in v8. Details: https://rxjs.dev/deprecations/array-argument |
| `rxjs` | `from` | `(input: O) => Observable<ObservedValueOf<O>>` | **DEPRECATED**: The `scheduler` parameter will be removed in v8. Use `scheduled`. Details: https://rxjs.dev/deprecations/scheduler-argument |
| `rxjs` | `fromEvent` | `(target: HasEventTargetAddRemove<T> \| ArrayLike<HasEventTargetAddRemove<T>>, eventName: string) => Observable<T>` | **DEPRECATED**: Do not specify explicit type parameters. Signatures with type parameters that cannot be inferred will be removed in v8. |
| `rxjs` | `fromEventPattern` | `(addHandler: (handler: NodeEventHandler) => any, removeHandler?: ((handler: NodeEventHandler, signal?: any) => void) \| undefined) => Observable<T>` | — |
| `rxjs` | `generate` | `(initialState: S, condition: ConditionFunc<S>, iterate: IterateFunc<S>, resultSelector: ResultFunc<S, T>, scheduler?: SchedulerLike \| undefined) => Observable<T>` | **DEPRECATED**: Instead of passing separate arguments, use the options argument. Signatures taking separate arguments will be removed in v8. |
| `rxjs` | `iif` | `(condition: () => boolean, trueResult: ObservableInput<T>, falseResult: ObservableInput<F>) => Observable<T \| F>` | Checks a boolean at subscription time, and chooses between one of two observable sources `iif` expects a function that returns a boolean (the `condition` function), and two sources |
| `rxjs` | `interval` | `(period?: number \| undefined, scheduler?: SchedulerLike \| undefined) => Observable<number>` | Creates an Observable that emits sequential numbers every specified interval of time, on a specified {@link SchedulerLike}. <span class="informal">Emits incremental numbers periodi |
| `rxjs` | `merge` | `(...sources: [...ObservableInputTuple<A>]) => Observable<A[number]>` | **DEPRECATED**: The `scheduler` parameter will be removed in v8. Use `scheduled` and `mergeAll`. Details: https://rxjs.dev/deprecations/scheduler-argument |
| `rxjs` | `never` | `() => Observable<never>` | **DEPRECATED**: Replaced with the {@link NEVER} constant. Will be removed in v8. |
| `rxjs` | `of` | `(value: null) => Observable<null>` | **DEPRECATED**: The `scheduler` parameter will be removed in v8. Use `scheduled`. Details: https://rxjs.dev/deprecations/scheduler-argument |
| `rxjs` | `onErrorResumeNext` | `(sources: [...ObservableInputTuple<A>]) => Observable<A[number]>` | — |
| `rxjs` | `pairs` | `(arr: readonly T[], scheduler?: SchedulerLike \| undefined) => Observable<[string, T]>` | **DEPRECATED**: Use `from(Object.entries(obj))` instead. Will be removed in v8. |
| `rxjs` | `partition` | `(source: ObservableInput<T>, predicate: (this: A, value: T, index: number) => value is U, thisArg: A) => [Observable<U>, Observable<Exclude<T, U>>]` | **DEPRECATED**: Use a closure instead of a `thisArg`. Signatures accepting a `thisArg` will be removed in v8. |
| `rxjs` | `race` | `(inputs: [...ObservableInputTuple<T>]) => Observable<T[number]>` | — |
| `rxjs` | `range` | `(start: number, count?: number \| undefined) => Observable<number>` | **DEPRECATED**: The `scheduler` parameter will be removed in v8. Use `range(start, count).pipe(observeOn(scheduler))` instead. Details: Details: https://rxjs.dev/deprecations/scheduler-argument |
| `rxjs` | `throwError` | `(errorFactory: () => any) => Observable<never>` | **DEPRECATED**: Support for passing an error value will be removed in v8. Instead, pass a factory function to `throwError(() => new Error('test'))`. This is because it will create the error at the moment it should be created and capture a more appropriate stack trace. If for some reason you need to create the error ahead of time, you can still do that: `const err = new Error('test'); throwError(() => err);`. |
| `rxjs` | `timer` | `(due: number \| Date, scheduler?: SchedulerLike \| undefined) => Observable<0>` | **DEPRECATED**: The signature allowing `undefined` to be passed for `intervalDuration` will be removed in v8. Use the `timer(dueTime, scheduler?)` signature instead. |
| `rxjs` | `using` | `(resourceFactory: () => void \| Unsubscribable, observableFactory: (resource: void \| Unsubscribable) => void \| T) => Observable<ObservedValueOf<T>>` | Creates an Observable that uses a resource which will be disposed at the same time as the Observable. <span class="informal">Use it when you catch yourself cleaning up after an Obs |
| `rxjs` | `zip` | `(sources: [...ObservableInputTuple<A>]) => Observable<A>` | — |
| `rxjs` | `scheduled` | `(input: ObservableInput<T>, scheduler: SchedulerLike) => Observable<T>` | Converts from a common {@link ObservableInput} type to an observable where subscription and emissions are scheduled on the provided scheduler. |
| `rxjs` | `audit` | `(durationSelector: (value: T) => ObservableInput<any>) => MonoTypeOperatorFunction<T>` | Ignores source values for a duration determined by another Observable, then emits the most recent value from the source Observable, then repeats this process. <span class="informal |
| `rxjs` | `auditTime` | `(duration: number, scheduler?: SchedulerLike \| undefined) => MonoTypeOperatorFunction<T>` | Ignores source values for `duration` milliseconds, then emits the most recent value from the source Observable, then repeats this process. <span class="informal">When it sees a sou |
| `rxjs` | `buffer` | `(closingNotifier: ObservableInput<any>) => OperatorFunction<T, T[]>` | Buffers the source Observable values until `closingNotifier` emits. <span class="informal">Collects values from the past as an array, and emits that array only when another Observa |
| `rxjs` | `bufferCount` | `(bufferSize: number, startBufferEvery?: number \| null \| undefined) => OperatorFunction<T, T[]>` | Buffers the source Observable values until the size hits the maximum `bufferSize` given. <span class="informal">Collects values from the past as an array, and emits that array only |
| `rxjs` | `bufferTime` | `(bufferTimeSpan: number, scheduler?: SchedulerLike \| undefined) => OperatorFunction<T, T[]>` | — |
| `rxjs` | `bufferToggle` | `(openings: ObservableInput<O>, closingSelector: (value: O) => ObservableInput<any>) => OperatorFunction<T, T[]>` | Buffers the source Observable values starting from an emission from `openings` and ending when the output of `closingSelector` emits. <span class="informal">Collects values from th |
| `rxjs` | `bufferWhen` | `(closingSelector: () => ObservableInput<any>) => OperatorFunction<T, T[]>` | Buffers the source Observable values, using a factory function of closing Observables to determine when to close, emit, and reset the buffer. <span class="informal">Collects values |
| `rxjs` | `catchError` | `(selector: (err: any, caught: Observable<T>) => O) => OperatorFunction<T, T \| ObservedValueOf<O>>` | — |
| `rxjs` | `combineAll` | `() => OperatorFunction<ObservableInput<T>, T[]>` | **DEPRECATED**: Renamed to {@link combineLatestAll}. Will be removed in v8. |
| `rxjs` | `combineLatestAll` | `() => OperatorFunction<ObservableInput<T>, T[]>` | — |
| `rxjs` | `combineLatestWith` | `(...otherSources: [...ObservableInputTuple<A>]) => OperatorFunction<T, [arg: T, ...rest: A]>` | Create an observable that combines the latest values from all passed observables and the source into arrays and emits them. Returns an observable, that when subscribed to, will sub |
| `rxjs` | `concatAll` | `() => OperatorFunction<O, ObservedValueOf<O>>` | Converts a higher-order Observable into a first-order Observable by concatenating the inner Observables in order. <span class="informal">Flattens an Observable-of-Observables by pu |
| `rxjs` | `concatMap` | `(project: (value: T, index: number) => O) => OperatorFunction<T, ObservedValueOf<O>>` | **DEPRECATED**: The `resultSelector` parameter will be removed in v8. Use an inner `map` instead. Details: https://rxjs.dev/deprecations/resultSelector |
| `rxjs` | `concatMapTo` | `(observable: O) => OperatorFunction<unknown, ObservedValueOf<O>>` | **DEPRECATED**: Will be removed in v9. Use {@link concatMap } instead: `concatMap(() => result)` |
| `rxjs` | `concatWith` | `(...otherSources: [...ObservableInputTuple<A>]) => OperatorFunction<T, T \| A[number]>` | Emits all of the values from the source observable, then, once it completes, subscribes to each observable source provided, one at a time, emitting all of their values, and not sub |
| `rxjs` | `connect` | `(selector: (shared: Observable<T>) => O, config?: ConnectConfig<T> \| undefined) => OperatorFunction<T, ObservedValueOf<O>>` | Creates an observable by multicasting the source within a function that allows the developer to define the usage of the multicast prior to connection. This is particularly useful i |
| `rxjs` | `count` | `(predicate?: ((value: T, index: number) => boolean) \| undefined) => OperatorFunction<T, number>` | Counts the number of emissions on the source and emits that number when the source completes. <span class="informal">Tells how many values were emitted, when the source completes.< |
| `rxjs` | `debounce` | `(durationSelector: (value: T) => ObservableInput<any>) => MonoTypeOperatorFunction<T>` | Emits a notification from the source Observable only after a particular time span determined by another Observable has passed without another source emission. <span class="informal |
| `rxjs` | `debounceTime` | `(dueTime: number, scheduler?: SchedulerLike \| undefined) => MonoTypeOperatorFunction<T>` | Emits a notification from the source Observable only after a particular time span has passed without another source emission. <span class="informal">It's like {@link delay }, but p |
| `rxjs` | `defaultIfEmpty` | `(defaultValue: R) => OperatorFunction<T, T \| R>` | Emits a given value if the source Observable completes without emitting any `next` value, otherwise mirrors the source Observable. <span class="informal">If the source Observable t |
| `rxjs` | `delay` | `(due: number \| Date, scheduler?: SchedulerLike \| undefined) => MonoTypeOperatorFunction<T>` | Delays the emission of items from the source Observable by a given timeout or until a given Date. <span class="informal">Time shifts each item by some specified amount of milliseco |
| `rxjs` | `delayWhen` | `(delayDurationSelector: (value: T, index: number) => ObservableInput<any>, subscriptionDelay: Observable<any>) => MonoTypeOperatorFunction<T>` | **DEPRECATED**: The `subscriptionDelay` parameter will be removed in v8. |
| `rxjs` | `dematerialize` | `() => OperatorFunction<N, ValueFromNotification<N>>` | Converts an Observable of {@link ObservableNotification} objects into the emissions that they represent. <span class="informal">Unwraps {@link ObservableNotification} objects as ac |
| `rxjs` | `distinct` | `(keySelector?: ((value: T) => K) \| undefined, flushes?: ObservableInput<any> \| undefined) => MonoTypeOperatorFunction<T>` | Returns an Observable that emits all items emitted by the source Observable that are distinct by comparison from previous items. If a `keySelector` function is provided, then it wi |
| `rxjs` | `distinctUntilChanged` | `(comparator?: ((previous: T, current: T) => boolean) \| undefined) => MonoTypeOperatorFunction<T>` | — |
| `rxjs` | `distinctUntilKeyChanged` | `(key: keyof T) => MonoTypeOperatorFunction<T>` | — |

_Showing first 60 of 257 exported functions._

## Exported Classes & Constructors

| Subpath | Class | Constructor Signature | Key Members | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `rxjs` | `Observable` | `(subscribe?: ((this: Observable<T>, subscriber: Subscriber<T>) => TeardownLogic) \| undefined) => Observable<T>` | `T`, `source`, `operator`, `lift`, `subscribe`, `forEach`, `pipe`, `toPromise` | A representation of any set of values over any amount of time. This is the most basic building block of RxJS. |
| `rxjs` | `ConnectableObservable` | `(source: Observable<T>, subjectFactory: () => Subject<T>) => ConnectableObservable<T>` | `T`, `source`, `subjectFactory`, `getSubject`, `connect`, `refCount` | **DEPRECATED**: Will be removed in v8. Use {@link connectable } to create a connectable observable. If you are using the `refCount` method of `ConnectableObservable`, use the {@link share } operator instead. Details: https://rxjs.dev/deprecations/multicasting |
| `rxjs` | `Subject` | `() => Subject<T>` | `T`, `closed`, `currentObservers`, `observers`, `isStopped`, `hasError`, `thrownError`, `lift`, `next`, `error`, `complete`, `unsubscribe`, `observed`, `asObservable` | A Subject is a special type of Observable that allows values to be multicasted to many Observers. Subjects are like EventEmitters. Every Subject is an Observable and an Observer. Y |
| `rxjs` | `BehaviorSubject` | `(_value: T) => BehaviorSubject<T>` | `T`, `value`, `getValue`, `next` | A variant of Subject that requires an initial value and emits its current value whenever it is subscribed to. |
| `rxjs` | `ReplaySubject` | `(_bufferSize?: number \| undefined, _windowTime?: number \| undefined, _timestampProvider?: TimestampProvider \| undefined) => ReplaySubject<T>` | `T`, `next` | A variant of {@link Subject} that "replays" old values to new subscribers by emitting them when they first subscribe. `ReplaySubject` has an internal buffer that will store a speci |
| `rxjs` | `AsyncSubject` | `() => AsyncSubject<T>` | `T`, `next`, `complete` | A variant of Subject that only emits a value when it completes. It will emit its latest value to all its observers on completion. |
| `rxjs` | `VirtualTimeScheduler` | `(schedulerActionCtor?: typeof AsyncAction \| undefined, maxFrames?: number \| undefined) => VirtualTimeScheduler` | `maxFrames`, `frame`, `index`, `flush` | — |
| `rxjs` | `VirtualAction` | `(scheduler: VirtualTimeScheduler, work: (this: SchedulerAction<T>, state?: T \| undefined) => void, index?: number \| undefined) => VirtualAction<T>` | `T`, `scheduler`, `work`, `index`, `active`, `schedule`, `requestAsyncId`, `recycleAsyncId` | — |
| `rxjs` | `Scheduler` | `(schedulerActionCtor: typeof Action, now?: (() => number) \| undefined) => Scheduler` | `schedulerActionCtor`, `now`, `schedule` | **DEPRECATED**: Scheduler is an internal implementation detail of RxJS, and should not be used directly. Rather, create your own class and implement {@link SchedulerLike}. Will be made internal in v8. |
| `rxjs` | `Subscription` | `(initialTeardown?: (() => void) \| undefined) => Subscription` | `initialTeardown`, `closed`, `unsubscribe`, `add`, `remove` | Represents a disposable resource, such as the execution of an Observable. A Subscription has one important method, `unsubscribe`, that takes no argument and just disposes the resou |
| `rxjs` | `Subscriber` | `(destination?: Subscriber<any> \| Observer<any> \| undefined) => Subscriber<T>` | `T`, `isStopped`, `destination`, `next`, `error`, `complete`, `unsubscribe` | Implements the {@link Observer} interface and extends the {@link Subscription} class. While the {@link Observer} is the public API for consuming the values of an {@link Observable  |
| `rxjs` | `Notification` | `(kind: "N", value?: T \| undefined) => Notification<T>` | `T`, `kind`, `value`, `error`, `hasValue`, `observe`, `do`, `accept`, `toObservable` | **DEPRECATED**: It is NOT recommended to create instances of `Notification` directly. Rather, try to create POJOs matching the signature outlined in {@link ObservableNotification}. For example: `{ kind: 'N', value: 1 }`, `{ kind: 'E', error: new Error('bad') }`, or `{ kind: 'C' }`. Will be removed in v8. |
| `rxjs` | `ArgumentOutOfRangeError` | `() => ArgumentOutOfRangeError` | — | An error thrown when an element was queried at a certain index of an Observable, but no such index or position exists in that sequence. |
| `rxjs` | `EmptyError` | `() => EmptyError` | — | An error thrown when an Observable or a sequence was queried but has no elements. |
| `rxjs` | `NotFoundError` | `(message: string) => NotFoundError` | — | An error thrown when a value or values are missing from an observable sequence. |
| `rxjs` | `ObjectUnsubscribedError` | `() => ObjectUnsubscribedError` | — | An error thrown when an action is invalid because the object has been unsubscribed. |
| `rxjs` | `SequenceError` | `(message: string) => SequenceError` | — | An error thrown when something is wrong with the sequence of values arriving on the observable. |
| `rxjs` | `TimeoutError` | `(info?: TimeoutInfo<T, M> \| undefined) => TimeoutError<T, M>` | `T`, `M`, `info` | An error emitted when a timeout occurs. An error thrown by the {@link timeout} operator. Provided so users can use as a type and do quality comparisons. We recommend you do not sub |
| `rxjs` | `UnsubscriptionError` | `(errors: any[]) => UnsubscriptionError` | `errors` | An error thrown when one or more errors have occurred during the `unsubscribe` of a {@link Subscription }. |
| `rxjs/ajax` | `AjaxError` | `(message: string, xhr: XMLHttpRequest, request: AjaxRequest) => AjaxError` | `xhr`, `request`, `status`, `responseType`, `response` | A normalized AJAX error. Thrown when an error occurs during an AJAX request. This is only exported because it is useful for checking to see if an error is an `instanceof AjaxError` |
| `rxjs/ajax` | `AjaxTimeoutError` | `(xhr: XMLHttpRequest, request: AjaxRequest) => AjaxTimeoutError` | — | Thrown when an AJAX request times out. Not to be confused with {@link TimeoutError }. This is exported only because it is useful for checking to see if errors are an `instanceof Aj |
| `rxjs/ajax` | `AjaxResponse` | `(originalEvent: ProgressEvent<EventTarget>, xhr: XMLHttpRequest, request: AjaxRequest, type?: "upload_loadstart" \| "upload_progress" \| "upload_load" \| "download_loadstart" \| "downlo...) => AjaxResponse<T>` | `T`, `originalEvent`, `xhr`, `request`, `type`, `status`, `response`, `responseType`, `loaded`, `total`, `responseHeaders` | A normalized response from an AJAX request. To get the data from the response, you will want to read the `response` property. - DO NOT create instances of this class directly. - DO |
| `rxjs/testing` | `TestScheduler` | `(assertDeepEqual: (actual: any, expected: any) => boolean \| void) => TestScheduler` | `assertDeepEqual`, `hotObservables`, `coldObservables`, `flushTests`, `runMode`, `createTime`, `createColdObservable`, `createHotObservable`, `materializeInnerObservable`, `expectObservable`, `expectSubscriptions`, `flush`, `createAnimator`, `createDelegates`, `run` | — |
| `rxjs/webSocket` | `WebSocketSubject` | `(urlConfigOrSource: string \| WebSocketSubjectConfig<T> \| Observable<T>, destination?: Observer<T> \| undefined) => WebSocketSubject<T>` | `T`, `lift`, `multiplex`, `unsubscribe` | — |

## Exported Variables, Constants & Components

| Subpath | Export Name | Type / Value Shape | Notes |
| :--- | :--- | :--- | :--- |
| `rxjs` | `observable` | `string \| symbol` | **DEPRECATED**: We will no longer be exporting this symbol in upcoming versions of RxJS. Instead polyfill and use Symbol.observable directly *or* use https://www.npmjs.com/package/symbol-observable |
| `rxjs` | `asap` | `AsapScheduler` | **DEPRECATED**: Renamed to {@link asapScheduler}. Will be removed in v8. |
| `rxjs` | `asapScheduler` | `AsapScheduler` | Asap Scheduler <span class="informal">Perform task as fast as it can be performed asynchronously</span> `asap` scheduler behaves the same as {@link asyncScheduler } scheduler when  |
| `rxjs` | `async` | `AsyncScheduler` | **DEPRECATED**: Renamed to {@link asyncScheduler}. Will be removed in v8. |
| `rxjs` | `asyncScheduler` | `AsyncScheduler` | Async Scheduler <span class="informal">Schedule task as if you used setTimeout(task, duration)</span> `async` scheduler schedules tasks asynchronously, by putting them on the JavaS |
| `rxjs` | `queue` | `QueueScheduler` | **DEPRECATED**: Renamed to {@link queueScheduler}. Will be removed in v8. |
| `rxjs` | `queueScheduler` | `QueueScheduler` | Queue Scheduler <span class="informal">Put every next task on a queue, instead of executing it immediately</span> `queue` scheduler, when used with delay, behaves the same as {@lin |
| `rxjs` | `animationFrame` | `AnimationFrameScheduler` | **DEPRECATED**: Renamed to {@link animationFrameScheduler}. Will be removed in v8. |
| `rxjs` | `animationFrameScheduler` | `AnimationFrameScheduler` | Animation Frame Scheduler <span class="informal">Perform task when `window.requestAnimationFrame` would fire</span> When `animationFrame` scheduler is used with delay, it will fall |
| `rxjs` | `EMPTY` | `Observable<never>` | A simple Observable that emits no items to the Observer and immediately emits a complete notification. <span class="informal">Just emits 'complete', and nothing else.</span> ![](em |
| `rxjs` | `NEVER` | `Observable<never>` | An Observable that emits no items to the Observer and never completes. ![](never.png) A simple Observable that emits neither values nor errors nor the completion notification. It c |
| `rxjs` | `config` | `GlobalConfig` | The {@link GlobalConfig} object for RxJS. It is used to configure things like how to react on unhandled errors. |

## Options, Config Variables & Exported Types

| Subpath | Type / Interface | Key Fields / Properties |
| :--- | :--- | :--- |
| `rxjs` | `GroupedObservable` | An observable of values that is the emitted by the result of a {@link groupBy} operator, contains a `key` property for the grouping. |
| `rxjs` | `Operator` | * |
| `rxjs` | `NotificationKind` | `NEXT`, `ERROR`, `COMPLETE` |
| `rxjs` | `GlobalConfig` | The global configuration object for RxJS, used to configure things like how to react on unhandled errors. Accessible via {@link config} object. |
| `rxjs` | `ConnectConfig` | An object used to configure {@link connect} operator. |
| `rxjs` | `BasicGroupByOptions` | — |
| `rxjs` | `GroupByOptionsWithElement` | — |
| `rxjs` | `RepeatConfig` | — |
| `rxjs` | `RetryConfig` | The {@link retry} operator configuration object. `retry` either accepts a `number` or an object described by this interface. |
| `rxjs` | `ShareConfig` | — |
| `rxjs` | `ShareReplayConfig` | — |
| `rxjs` | `TapObserver` | An extension to the {@link Observer} interface used only by the {@link tap} operator. It provides a useful set of callbacks a user can register to do side-effects in cases other th |
| `rxjs` | `ThrottleConfig` | An object interface used by {@link throttle} or {@link throttleTime } that ensure configuration options of these operators. |
| `rxjs` | `TimeoutConfig` | — |
| `rxjs` | `TimeoutInfo` | — |
| `rxjs` | `UnaryFunction` | A function type interface that describes a function that accepts one parameter `T` and returns another parameter `R`. Usually used to describe {@link OperatorFunction} - it always  |
| `rxjs` | `OperatorFunction` | — |
| `rxjs` | `FactoryOrValue` | — |
| `rxjs` | `MonoTypeOperatorFunction` | A function type interface that describes a function that accepts and returns a parameter of the same type. Used to describe {@link OperatorFunction} with the only one type: `Operat |
| `rxjs` | `Timestamp` | A value and the time at which it was emitted. Emitted by the `timestamp` operator |
| `rxjs` | `TimeInterval` | A value emitted and the amount of time since the last value was emitted. Emitted by the `timeInterval` operator. |
| `rxjs` | `Unsubscribable` | — |
| `rxjs` | `TeardownLogic` | — |
| `rxjs` | `SubscriptionLike` | — |
| `rxjs` | `SubscribableOrPromise` | — |
| `rxjs` | `Subscribable` | OBSERVABLE INTERFACES |
| `rxjs` | `ObservableInput` | Valid types that can be converted to observables. |
| `rxjs` | `ObservableLike` | — |
| `rxjs` | `InteropObservable` | An object that implements the `Symbol.observable` interface. |
| `rxjs` | `NextNotification` | A notification representing a "next" from an observable. Can be used with {@link dematerialize }. |
| `rxjs` | `ErrorNotification` | A notification representing an "error" from an observable. Can be used with {@link dematerialize }. |
| `rxjs` | `CompleteNotification` | A notification representing a "completion" from an observable. Can be used with {@link dematerialize }. |
| `rxjs` | `ObservableNotification` | Valid observable notification types. |
| `rxjs` | `NextObserver` | — |
| `rxjs` | `ErrorObserver` | — |
| `rxjs` | `CompletionObserver` | — |
| `rxjs` | `PartialObserver` | — |
| `rxjs` | `Observer` | An object interface that defines a set of callback functions a user can use to get notified of any set of {@link Observable} {@link guide /glossary-and-semantics#notification notif |
| `rxjs` | `SubjectLike` | — |
| `rxjs` | `SchedulerLike` | — |
| `rxjs` | `SchedulerAction` | — |
| `rxjs` | `TimestampProvider` | This is a type that provides a method to allow RxJS to create a numeric timestamp |
| `rxjs` | `ObservedValueOf` | Extracts the type from an `ObservableInput<any>`. If you have `O extends ObservableInput<any>` and you pass in `Observable<number>`, or `Promise<number>`, etc, it will type as `num |
| `rxjs` | `ObservedValueUnionFromArray` | Extracts a union of element types from an `ObservableInput<any>[]`. If you have `O extends ObservableInput<any>[]` and you pass in `Observable<string>[]` or `Promise<string>[]` you |
| `rxjs` | `ObservedValuesFromArray` | — |

_Showing first 45 of 72 exported types/interfaces._

## Deprecations & Latest Approach

The following `@deprecated` symbols/options were detected in the installed declarations:

- **`Observable.source`** (`rxjs`): Internal implementation detail, do not use directly. Will be made internal in v8.
- **`Observable.operator`** (`rxjs`): Internal implementation detail, do not use directly. Will be made internal in v8.
- **`Observable.lift`** (`rxjs`): Internal implementation detail, do not use directly. Will be made internal in v8. If you have implemented an operator using `lift`, it is recommended that you create an operator by simply returning `new Observable()` directly. See "Creating new operators from scratch" section here: https://rxjs.dev/guide/operators
- **`Observable.subscribe`** (`rxjs`): Instead of passing separate callback arguments, use an observer argument. Signatures taking separate callback arguments will be removed in v8. Details: https://rxjs.dev/deprecations/subscribe-arguments
- **`Observable.forEach`** (`rxjs`): Passing a Promise constructor will no longer be available in upcoming versions of RxJS. This is because it adds weight to the library, for very little benefit. If you need this functionality, it is recommended that you either polyfill Promise, or you create an adapter to convert the returned native promise to whatever promise implementation you wanted. Will be removed in v8.
- **`Observable.toPromise`** (`rxjs`): Replaced with {@link firstValueFrom } and {@link lastValueFrom }. Will be removed in v8. Details: https://rxjs.dev/deprecations/to-promise
- **`ConnectableObservable`** (`rxjs`): Will be removed in v8. Use {@link connectable } to create a connectable observable. If you are using the `refCount` method of `ConnectableObservable`, use the {@link share } operator instead. Details: https://rxjs.dev/deprecations/multicasting
- **`ConnectableObservable.source`** (`rxjs`): Internal implementation detail, do not use directly. Will be made internal in v8.
- **`ConnectableObservable.connect`** (`rxjs`): {@link ConnectableObservable} will be removed in v8. Use {@link connectable } instead. Details: https://rxjs.dev/deprecations/multicasting
- **`ConnectableObservable.refCount`** (`rxjs`): {@link ConnectableObservable} will be removed in v8. Use the {@link share } operator instead. Details: https://rxjs.dev/deprecations/multicasting
- **`Operator`** (`rxjs`): Internal implementation detail, do not use directly. Will be made internal in v8.
- **`observable`** (`rxjs`): We will no longer be exporting this symbol in upcoming versions of RxJS. Instead polyfill and use Symbol.observable directly *or* use https://www.npmjs.com/package/symbol-observable
- **`Subject.observers`** (`rxjs`): Internal implementation detail, do not use directly. Will be made internal in v8.
- **`Subject.isStopped`** (`rxjs`): Internal implementation detail, do not use directly. Will be made internal in v8.
- **`Subject.hasError`** (`rxjs`): Internal implementation detail, do not use directly. Will be made internal in v8.
- **`Subject.thrownError`** (`rxjs`): Internal implementation detail, do not use directly. Will be made internal in v8.
- **`Subject.lift`** (`rxjs`): Internal implementation detail, do not use directly. Will be made internal in v8.
- **`asap`** (`rxjs`): Renamed to {@link asapScheduler}. Will be removed in v8.
- **`async`** (`rxjs`): Renamed to {@link asyncScheduler}. Will be removed in v8.
- **`queue`** (`rxjs`): Renamed to {@link queueScheduler}. Will be removed in v8.
- **`animationFrame`** (`rxjs`): Renamed to {@link animationFrameScheduler}. Will be removed in v8.
- **`VirtualTimeScheduler.index`** (`rxjs`): Internal implementation detail, do not use directly. Will be made internal in v8.
- **`Scheduler`** (`rxjs`): Scheduler is an internal implementation detail of RxJS, and should not be used directly. Rather, create your own class and implement {@link SchedulerLike}. Will be made internal in v8.
- **`Subscriber.isStopped`** (`rxjs`): Internal implementation detail, do not use directly. Will be made internal in v8.
- **`Subscriber.destination`** (`rxjs`): Internal implementation detail, do not use directly. Will be made internal in v8.
