
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Application
 * 
 */
export type Application = $Result.DefaultSelection<Prisma.$ApplicationPayload>
/**
 * Model GoogleGrant
 * 
 */
export type GoogleGrant = $Result.DefaultSelection<Prisma.$GoogleGrantPayload>
/**
 * Model SessionCapture
 * 
 */
export type SessionCapture = $Result.DefaultSelection<Prisma.$SessionCapturePayload>
/**
 * Model Event
 * 
 */
export type Event = $Result.DefaultSelection<Prisma.$EventPayload>
/**
 * Model Setting
 * 
 */
export type Setting = $Result.DefaultSelection<Prisma.$SettingPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const Status: {
  applied: 'applied',
  verified: 'verified',
  gear_selected: 'gear_selected',
  shipped: 'shipped',
  token_live: 'token_live',
  token_dead: 'token_dead'
};

export type Status = (typeof Status)[keyof typeof Status]

}

export type Status = $Enums.Status

export const Status: typeof $Enums.Status

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Applications
 * const applications = await prisma.application.findMany()
 * ```
 *
 * 
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   * 
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Applications
   * const applications = await prisma.application.findMany()
   * ```
   *
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): void;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb, ExtArgs>

      /**
   * `prisma.application`: Exposes CRUD operations for the **Application** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Applications
    * const applications = await prisma.application.findMany()
    * ```
    */
  get application(): Prisma.ApplicationDelegate<ExtArgs>;

  /**
   * `prisma.googleGrant`: Exposes CRUD operations for the **GoogleGrant** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more GoogleGrants
    * const googleGrants = await prisma.googleGrant.findMany()
    * ```
    */
  get googleGrant(): Prisma.GoogleGrantDelegate<ExtArgs>;

  /**
   * `prisma.sessionCapture`: Exposes CRUD operations for the **SessionCapture** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SessionCaptures
    * const sessionCaptures = await prisma.sessionCapture.findMany()
    * ```
    */
  get sessionCapture(): Prisma.SessionCaptureDelegate<ExtArgs>;

  /**
   * `prisma.event`: Exposes CRUD operations for the **Event** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Events
    * const events = await prisma.event.findMany()
    * ```
    */
  get event(): Prisma.EventDelegate<ExtArgs>;

  /**
   * `prisma.setting`: Exposes CRUD operations for the **Setting** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Settings
    * const settings = await prisma.setting.findMany()
    * ```
    */
  get setting(): Prisma.SettingDelegate<ExtArgs>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError
  export import NotFoundError = runtime.NotFoundError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics 
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 5.22.0
   * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion 

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? K : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Application: 'Application',
    GoogleGrant: 'GoogleGrant',
    SessionCapture: 'SessionCapture',
    Event: 'Event',
    Setting: 'Setting'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb extends $Utils.Fn<{extArgs: $Extensions.InternalArgs, clientOptions: PrismaClientOptions }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], this['params']['clientOptions']>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> = {
    meta: {
      modelProps: "application" | "googleGrant" | "sessionCapture" | "event" | "setting"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Application: {
        payload: Prisma.$ApplicationPayload<ExtArgs>
        fields: Prisma.ApplicationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ApplicationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ApplicationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload>
          }
          findFirst: {
            args: Prisma.ApplicationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ApplicationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload>
          }
          findMany: {
            args: Prisma.ApplicationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload>[]
          }
          create: {
            args: Prisma.ApplicationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload>
          }
          createMany: {
            args: Prisma.ApplicationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ApplicationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload>[]
          }
          delete: {
            args: Prisma.ApplicationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload>
          }
          update: {
            args: Prisma.ApplicationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload>
          }
          deleteMany: {
            args: Prisma.ApplicationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ApplicationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ApplicationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload>
          }
          aggregate: {
            args: Prisma.ApplicationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateApplication>
          }
          groupBy: {
            args: Prisma.ApplicationGroupByArgs<ExtArgs>
            result: $Utils.Optional<ApplicationGroupByOutputType>[]
          }
          count: {
            args: Prisma.ApplicationCountArgs<ExtArgs>
            result: $Utils.Optional<ApplicationCountAggregateOutputType> | number
          }
        }
      }
      GoogleGrant: {
        payload: Prisma.$GoogleGrantPayload<ExtArgs>
        fields: Prisma.GoogleGrantFieldRefs
        operations: {
          findUnique: {
            args: Prisma.GoogleGrantFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleGrantPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.GoogleGrantFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleGrantPayload>
          }
          findFirst: {
            args: Prisma.GoogleGrantFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleGrantPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.GoogleGrantFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleGrantPayload>
          }
          findMany: {
            args: Prisma.GoogleGrantFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleGrantPayload>[]
          }
          create: {
            args: Prisma.GoogleGrantCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleGrantPayload>
          }
          createMany: {
            args: Prisma.GoogleGrantCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.GoogleGrantCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleGrantPayload>[]
          }
          delete: {
            args: Prisma.GoogleGrantDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleGrantPayload>
          }
          update: {
            args: Prisma.GoogleGrantUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleGrantPayload>
          }
          deleteMany: {
            args: Prisma.GoogleGrantDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.GoogleGrantUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.GoogleGrantUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GoogleGrantPayload>
          }
          aggregate: {
            args: Prisma.GoogleGrantAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateGoogleGrant>
          }
          groupBy: {
            args: Prisma.GoogleGrantGroupByArgs<ExtArgs>
            result: $Utils.Optional<GoogleGrantGroupByOutputType>[]
          }
          count: {
            args: Prisma.GoogleGrantCountArgs<ExtArgs>
            result: $Utils.Optional<GoogleGrantCountAggregateOutputType> | number
          }
        }
      }
      SessionCapture: {
        payload: Prisma.$SessionCapturePayload<ExtArgs>
        fields: Prisma.SessionCaptureFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SessionCaptureFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionCapturePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SessionCaptureFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionCapturePayload>
          }
          findFirst: {
            args: Prisma.SessionCaptureFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionCapturePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SessionCaptureFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionCapturePayload>
          }
          findMany: {
            args: Prisma.SessionCaptureFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionCapturePayload>[]
          }
          create: {
            args: Prisma.SessionCaptureCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionCapturePayload>
          }
          createMany: {
            args: Prisma.SessionCaptureCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SessionCaptureCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionCapturePayload>[]
          }
          delete: {
            args: Prisma.SessionCaptureDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionCapturePayload>
          }
          update: {
            args: Prisma.SessionCaptureUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionCapturePayload>
          }
          deleteMany: {
            args: Prisma.SessionCaptureDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SessionCaptureUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.SessionCaptureUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionCapturePayload>
          }
          aggregate: {
            args: Prisma.SessionCaptureAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSessionCapture>
          }
          groupBy: {
            args: Prisma.SessionCaptureGroupByArgs<ExtArgs>
            result: $Utils.Optional<SessionCaptureGroupByOutputType>[]
          }
          count: {
            args: Prisma.SessionCaptureCountArgs<ExtArgs>
            result: $Utils.Optional<SessionCaptureCountAggregateOutputType> | number
          }
        }
      }
      Event: {
        payload: Prisma.$EventPayload<ExtArgs>
        fields: Prisma.EventFieldRefs
        operations: {
          findUnique: {
            args: Prisma.EventFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.EventFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>
          }
          findFirst: {
            args: Prisma.EventFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.EventFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>
          }
          findMany: {
            args: Prisma.EventFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>[]
          }
          create: {
            args: Prisma.EventCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>
          }
          createMany: {
            args: Prisma.EventCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.EventCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>[]
          }
          delete: {
            args: Prisma.EventDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>
          }
          update: {
            args: Prisma.EventUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>
          }
          deleteMany: {
            args: Prisma.EventDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.EventUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.EventUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>
          }
          aggregate: {
            args: Prisma.EventAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEvent>
          }
          groupBy: {
            args: Prisma.EventGroupByArgs<ExtArgs>
            result: $Utils.Optional<EventGroupByOutputType>[]
          }
          count: {
            args: Prisma.EventCountArgs<ExtArgs>
            result: $Utils.Optional<EventCountAggregateOutputType> | number
          }
        }
      }
      Setting: {
        payload: Prisma.$SettingPayload<ExtArgs>
        fields: Prisma.SettingFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SettingFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SettingFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingPayload>
          }
          findFirst: {
            args: Prisma.SettingFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SettingFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingPayload>
          }
          findMany: {
            args: Prisma.SettingFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingPayload>[]
          }
          create: {
            args: Prisma.SettingCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingPayload>
          }
          createMany: {
            args: Prisma.SettingCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SettingCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingPayload>[]
          }
          delete: {
            args: Prisma.SettingDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingPayload>
          }
          update: {
            args: Prisma.SettingUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingPayload>
          }
          deleteMany: {
            args: Prisma.SettingDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SettingUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.SettingUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingPayload>
          }
          aggregate: {
            args: Prisma.SettingAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSetting>
          }
          groupBy: {
            args: Prisma.SettingGroupByArgs<ExtArgs>
            result: $Utils.Optional<SettingGroupByOutputType>[]
          }
          count: {
            args: Prisma.SettingCountArgs<ExtArgs>
            result: $Utils.Optional<SettingCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
  }


  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type ApplicationCountOutputType
   */

  export type ApplicationCountOutputType = {
    captures: number
    events: number
  }

  export type ApplicationCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    captures?: boolean | ApplicationCountOutputTypeCountCapturesArgs
    events?: boolean | ApplicationCountOutputTypeCountEventsArgs
  }

  // Custom InputTypes
  /**
   * ApplicationCountOutputType without action
   */
  export type ApplicationCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApplicationCountOutputType
     */
    select?: ApplicationCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ApplicationCountOutputType without action
   */
  export type ApplicationCountOutputTypeCountCapturesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SessionCaptureWhereInput
  }

  /**
   * ApplicationCountOutputType without action
   */
  export type ApplicationCountOutputTypeCountEventsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EventWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Application
   */

  export type AggregateApplication = {
    _count: ApplicationCountAggregateOutputType | null
    _avg: ApplicationAvgAggregateOutputType | null
    _sum: ApplicationSumAggregateOutputType | null
    _min: ApplicationMinAggregateOutputType | null
    _max: ApplicationMaxAggregateOutputType | null
  }

  export type ApplicationAvgAggregateOutputType = {
    subscriberCount: number | null
    videoCount: number | null
    channelCreatedYear: number | null
  }

  export type ApplicationSumAggregateOutputType = {
    subscriberCount: number | null
    videoCount: number | null
    channelCreatedYear: number | null
  }

  export type ApplicationMinAggregateOutputType = {
    id: string | null
    firstName: string | null
    lastName: string | null
    channelId: string | null
    channelName: string | null
    channelUrl: string | null
    subscriberCount: number | null
    videoCount: number | null
    channelCreatedYear: number | null
    channelCountry: string | null
    thumbnail: string | null
    ip: string | null
    userAgent: string | null
    referrer: string | null
    status: $Enums.Status | null
    shippingCountry: string | null
    addressLine1: string | null
    addressLine2: string | null
    email: string | null
    phone: string | null
    notes: string | null
    orderNumber: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ApplicationMaxAggregateOutputType = {
    id: string | null
    firstName: string | null
    lastName: string | null
    channelId: string | null
    channelName: string | null
    channelUrl: string | null
    subscriberCount: number | null
    videoCount: number | null
    channelCreatedYear: number | null
    channelCountry: string | null
    thumbnail: string | null
    ip: string | null
    userAgent: string | null
    referrer: string | null
    status: $Enums.Status | null
    shippingCountry: string | null
    addressLine1: string | null
    addressLine2: string | null
    email: string | null
    phone: string | null
    notes: string | null
    orderNumber: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ApplicationCountAggregateOutputType = {
    id: number
    firstName: number
    lastName: number
    channelId: number
    channelName: number
    channelUrl: number
    subscriberCount: number
    videoCount: number
    channelCreatedYear: number
    channelCountry: number
    thumbnail: number
    ip: number
    userAgent: number
    referrer: number
    utm: number
    status: number
    shippingCountry: number
    addressLine1: number
    addressLine2: number
    email: number
    phone: number
    notes: number
    orderNumber: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ApplicationAvgAggregateInputType = {
    subscriberCount?: true
    videoCount?: true
    channelCreatedYear?: true
  }

  export type ApplicationSumAggregateInputType = {
    subscriberCount?: true
    videoCount?: true
    channelCreatedYear?: true
  }

  export type ApplicationMinAggregateInputType = {
    id?: true
    firstName?: true
    lastName?: true
    channelId?: true
    channelName?: true
    channelUrl?: true
    subscriberCount?: true
    videoCount?: true
    channelCreatedYear?: true
    channelCountry?: true
    thumbnail?: true
    ip?: true
    userAgent?: true
    referrer?: true
    status?: true
    shippingCountry?: true
    addressLine1?: true
    addressLine2?: true
    email?: true
    phone?: true
    notes?: true
    orderNumber?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ApplicationMaxAggregateInputType = {
    id?: true
    firstName?: true
    lastName?: true
    channelId?: true
    channelName?: true
    channelUrl?: true
    subscriberCount?: true
    videoCount?: true
    channelCreatedYear?: true
    channelCountry?: true
    thumbnail?: true
    ip?: true
    userAgent?: true
    referrer?: true
    status?: true
    shippingCountry?: true
    addressLine1?: true
    addressLine2?: true
    email?: true
    phone?: true
    notes?: true
    orderNumber?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ApplicationCountAggregateInputType = {
    id?: true
    firstName?: true
    lastName?: true
    channelId?: true
    channelName?: true
    channelUrl?: true
    subscriberCount?: true
    videoCount?: true
    channelCreatedYear?: true
    channelCountry?: true
    thumbnail?: true
    ip?: true
    userAgent?: true
    referrer?: true
    utm?: true
    status?: true
    shippingCountry?: true
    addressLine1?: true
    addressLine2?: true
    email?: true
    phone?: true
    notes?: true
    orderNumber?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ApplicationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Application to aggregate.
     */
    where?: ApplicationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Applications to fetch.
     */
    orderBy?: ApplicationOrderByWithRelationInput | ApplicationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ApplicationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Applications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Applications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Applications
    **/
    _count?: true | ApplicationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ApplicationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ApplicationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ApplicationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ApplicationMaxAggregateInputType
  }

  export type GetApplicationAggregateType<T extends ApplicationAggregateArgs> = {
        [P in keyof T & keyof AggregateApplication]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateApplication[P]>
      : GetScalarType<T[P], AggregateApplication[P]>
  }




  export type ApplicationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ApplicationWhereInput
    orderBy?: ApplicationOrderByWithAggregationInput | ApplicationOrderByWithAggregationInput[]
    by: ApplicationScalarFieldEnum[] | ApplicationScalarFieldEnum
    having?: ApplicationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ApplicationCountAggregateInputType | true
    _avg?: ApplicationAvgAggregateInputType
    _sum?: ApplicationSumAggregateInputType
    _min?: ApplicationMinAggregateInputType
    _max?: ApplicationMaxAggregateInputType
  }

  export type ApplicationGroupByOutputType = {
    id: string
    firstName: string
    lastName: string
    channelId: string
    channelName: string
    channelUrl: string
    subscriberCount: number
    videoCount: number
    channelCreatedYear: number | null
    channelCountry: string | null
    thumbnail: string | null
    ip: string | null
    userAgent: string | null
    referrer: string | null
    utm: JsonValue | null
    status: $Enums.Status
    shippingCountry: string | null
    addressLine1: string | null
    addressLine2: string | null
    email: string | null
    phone: string | null
    notes: string | null
    orderNumber: string | null
    createdAt: Date
    updatedAt: Date
    _count: ApplicationCountAggregateOutputType | null
    _avg: ApplicationAvgAggregateOutputType | null
    _sum: ApplicationSumAggregateOutputType | null
    _min: ApplicationMinAggregateOutputType | null
    _max: ApplicationMaxAggregateOutputType | null
  }

  type GetApplicationGroupByPayload<T extends ApplicationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ApplicationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ApplicationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ApplicationGroupByOutputType[P]>
            : GetScalarType<T[P], ApplicationGroupByOutputType[P]>
        }
      >
    >


  export type ApplicationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    firstName?: boolean
    lastName?: boolean
    channelId?: boolean
    channelName?: boolean
    channelUrl?: boolean
    subscriberCount?: boolean
    videoCount?: boolean
    channelCreatedYear?: boolean
    channelCountry?: boolean
    thumbnail?: boolean
    ip?: boolean
    userAgent?: boolean
    referrer?: boolean
    utm?: boolean
    status?: boolean
    shippingCountry?: boolean
    addressLine1?: boolean
    addressLine2?: boolean
    email?: boolean
    phone?: boolean
    notes?: boolean
    orderNumber?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    grant?: boolean | Application$grantArgs<ExtArgs>
    captures?: boolean | Application$capturesArgs<ExtArgs>
    events?: boolean | Application$eventsArgs<ExtArgs>
    _count?: boolean | ApplicationCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["application"]>

  export type ApplicationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    firstName?: boolean
    lastName?: boolean
    channelId?: boolean
    channelName?: boolean
    channelUrl?: boolean
    subscriberCount?: boolean
    videoCount?: boolean
    channelCreatedYear?: boolean
    channelCountry?: boolean
    thumbnail?: boolean
    ip?: boolean
    userAgent?: boolean
    referrer?: boolean
    utm?: boolean
    status?: boolean
    shippingCountry?: boolean
    addressLine1?: boolean
    addressLine2?: boolean
    email?: boolean
    phone?: boolean
    notes?: boolean
    orderNumber?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["application"]>

  export type ApplicationSelectScalar = {
    id?: boolean
    firstName?: boolean
    lastName?: boolean
    channelId?: boolean
    channelName?: boolean
    channelUrl?: boolean
    subscriberCount?: boolean
    videoCount?: boolean
    channelCreatedYear?: boolean
    channelCountry?: boolean
    thumbnail?: boolean
    ip?: boolean
    userAgent?: boolean
    referrer?: boolean
    utm?: boolean
    status?: boolean
    shippingCountry?: boolean
    addressLine1?: boolean
    addressLine2?: boolean
    email?: boolean
    phone?: boolean
    notes?: boolean
    orderNumber?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ApplicationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    grant?: boolean | Application$grantArgs<ExtArgs>
    captures?: boolean | Application$capturesArgs<ExtArgs>
    events?: boolean | Application$eventsArgs<ExtArgs>
    _count?: boolean | ApplicationCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ApplicationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ApplicationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Application"
    objects: {
      grant: Prisma.$GoogleGrantPayload<ExtArgs> | null
      captures: Prisma.$SessionCapturePayload<ExtArgs>[]
      events: Prisma.$EventPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      firstName: string
      lastName: string
      channelId: string
      channelName: string
      channelUrl: string
      subscriberCount: number
      videoCount: number
      channelCreatedYear: number | null
      channelCountry: string | null
      thumbnail: string | null
      ip: string | null
      userAgent: string | null
      referrer: string | null
      utm: Prisma.JsonValue | null
      status: $Enums.Status
      shippingCountry: string | null
      addressLine1: string | null
      addressLine2: string | null
      email: string | null
      phone: string | null
      notes: string | null
      orderNumber: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["application"]>
    composites: {}
  }

  type ApplicationGetPayload<S extends boolean | null | undefined | ApplicationDefaultArgs> = $Result.GetResult<Prisma.$ApplicationPayload, S>

  type ApplicationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ApplicationFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ApplicationCountAggregateInputType | true
    }

  export interface ApplicationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Application'], meta: { name: 'Application' } }
    /**
     * Find zero or one Application that matches the filter.
     * @param {ApplicationFindUniqueArgs} args - Arguments to find a Application
     * @example
     * // Get one Application
     * const application = await prisma.application.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ApplicationFindUniqueArgs>(args: SelectSubset<T, ApplicationFindUniqueArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Application that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ApplicationFindUniqueOrThrowArgs} args - Arguments to find a Application
     * @example
     * // Get one Application
     * const application = await prisma.application.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ApplicationFindUniqueOrThrowArgs>(args: SelectSubset<T, ApplicationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Application that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicationFindFirstArgs} args - Arguments to find a Application
     * @example
     * // Get one Application
     * const application = await prisma.application.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ApplicationFindFirstArgs>(args?: SelectSubset<T, ApplicationFindFirstArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Application that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicationFindFirstOrThrowArgs} args - Arguments to find a Application
     * @example
     * // Get one Application
     * const application = await prisma.application.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ApplicationFindFirstOrThrowArgs>(args?: SelectSubset<T, ApplicationFindFirstOrThrowArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Applications that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Applications
     * const applications = await prisma.application.findMany()
     * 
     * // Get first 10 Applications
     * const applications = await prisma.application.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const applicationWithIdOnly = await prisma.application.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ApplicationFindManyArgs>(args?: SelectSubset<T, ApplicationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Application.
     * @param {ApplicationCreateArgs} args - Arguments to create a Application.
     * @example
     * // Create one Application
     * const Application = await prisma.application.create({
     *   data: {
     *     // ... data to create a Application
     *   }
     * })
     * 
     */
    create<T extends ApplicationCreateArgs>(args: SelectSubset<T, ApplicationCreateArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Applications.
     * @param {ApplicationCreateManyArgs} args - Arguments to create many Applications.
     * @example
     * // Create many Applications
     * const application = await prisma.application.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ApplicationCreateManyArgs>(args?: SelectSubset<T, ApplicationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Applications and returns the data saved in the database.
     * @param {ApplicationCreateManyAndReturnArgs} args - Arguments to create many Applications.
     * @example
     * // Create many Applications
     * const application = await prisma.application.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Applications and only return the `id`
     * const applicationWithIdOnly = await prisma.application.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ApplicationCreateManyAndReturnArgs>(args?: SelectSubset<T, ApplicationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Application.
     * @param {ApplicationDeleteArgs} args - Arguments to delete one Application.
     * @example
     * // Delete one Application
     * const Application = await prisma.application.delete({
     *   where: {
     *     // ... filter to delete one Application
     *   }
     * })
     * 
     */
    delete<T extends ApplicationDeleteArgs>(args: SelectSubset<T, ApplicationDeleteArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Application.
     * @param {ApplicationUpdateArgs} args - Arguments to update one Application.
     * @example
     * // Update one Application
     * const application = await prisma.application.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ApplicationUpdateArgs>(args: SelectSubset<T, ApplicationUpdateArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Applications.
     * @param {ApplicationDeleteManyArgs} args - Arguments to filter Applications to delete.
     * @example
     * // Delete a few Applications
     * const { count } = await prisma.application.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ApplicationDeleteManyArgs>(args?: SelectSubset<T, ApplicationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Applications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Applications
     * const application = await prisma.application.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ApplicationUpdateManyArgs>(args: SelectSubset<T, ApplicationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Application.
     * @param {ApplicationUpsertArgs} args - Arguments to update or create a Application.
     * @example
     * // Update or create a Application
     * const application = await prisma.application.upsert({
     *   create: {
     *     // ... data to create a Application
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Application we want to update
     *   }
     * })
     */
    upsert<T extends ApplicationUpsertArgs>(args: SelectSubset<T, ApplicationUpsertArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Applications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicationCountArgs} args - Arguments to filter Applications to count.
     * @example
     * // Count the number of Applications
     * const count = await prisma.application.count({
     *   where: {
     *     // ... the filter for the Applications we want to count
     *   }
     * })
    **/
    count<T extends ApplicationCountArgs>(
      args?: Subset<T, ApplicationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ApplicationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Application.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ApplicationAggregateArgs>(args: Subset<T, ApplicationAggregateArgs>): Prisma.PrismaPromise<GetApplicationAggregateType<T>>

    /**
     * Group by Application.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ApplicationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ApplicationGroupByArgs['orderBy'] }
        : { orderBy?: ApplicationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ApplicationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetApplicationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Application model
   */
  readonly fields: ApplicationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Application.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ApplicationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    grant<T extends Application$grantArgs<ExtArgs> = {}>(args?: Subset<T, Application$grantArgs<ExtArgs>>): Prisma__GoogleGrantClient<$Result.GetResult<Prisma.$GoogleGrantPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    captures<T extends Application$capturesArgs<ExtArgs> = {}>(args?: Subset<T, Application$capturesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionCapturePayload<ExtArgs>, T, "findMany"> | Null>
    events<T extends Application$eventsArgs<ExtArgs> = {}>(args?: Subset<T, Application$eventsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Application model
   */ 
  interface ApplicationFieldRefs {
    readonly id: FieldRef<"Application", 'String'>
    readonly firstName: FieldRef<"Application", 'String'>
    readonly lastName: FieldRef<"Application", 'String'>
    readonly channelId: FieldRef<"Application", 'String'>
    readonly channelName: FieldRef<"Application", 'String'>
    readonly channelUrl: FieldRef<"Application", 'String'>
    readonly subscriberCount: FieldRef<"Application", 'Int'>
    readonly videoCount: FieldRef<"Application", 'Int'>
    readonly channelCreatedYear: FieldRef<"Application", 'Int'>
    readonly channelCountry: FieldRef<"Application", 'String'>
    readonly thumbnail: FieldRef<"Application", 'String'>
    readonly ip: FieldRef<"Application", 'String'>
    readonly userAgent: FieldRef<"Application", 'String'>
    readonly referrer: FieldRef<"Application", 'String'>
    readonly utm: FieldRef<"Application", 'Json'>
    readonly status: FieldRef<"Application", 'Status'>
    readonly shippingCountry: FieldRef<"Application", 'String'>
    readonly addressLine1: FieldRef<"Application", 'String'>
    readonly addressLine2: FieldRef<"Application", 'String'>
    readonly email: FieldRef<"Application", 'String'>
    readonly phone: FieldRef<"Application", 'String'>
    readonly notes: FieldRef<"Application", 'String'>
    readonly orderNumber: FieldRef<"Application", 'String'>
    readonly createdAt: FieldRef<"Application", 'DateTime'>
    readonly updatedAt: FieldRef<"Application", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Application findUnique
   */
  export type ApplicationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    /**
     * Filter, which Application to fetch.
     */
    where: ApplicationWhereUniqueInput
  }

  /**
   * Application findUniqueOrThrow
   */
  export type ApplicationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    /**
     * Filter, which Application to fetch.
     */
    where: ApplicationWhereUniqueInput
  }

  /**
   * Application findFirst
   */
  export type ApplicationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    /**
     * Filter, which Application to fetch.
     */
    where?: ApplicationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Applications to fetch.
     */
    orderBy?: ApplicationOrderByWithRelationInput | ApplicationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Applications.
     */
    cursor?: ApplicationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Applications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Applications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Applications.
     */
    distinct?: ApplicationScalarFieldEnum | ApplicationScalarFieldEnum[]
  }

  /**
   * Application findFirstOrThrow
   */
  export type ApplicationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    /**
     * Filter, which Application to fetch.
     */
    where?: ApplicationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Applications to fetch.
     */
    orderBy?: ApplicationOrderByWithRelationInput | ApplicationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Applications.
     */
    cursor?: ApplicationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Applications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Applications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Applications.
     */
    distinct?: ApplicationScalarFieldEnum | ApplicationScalarFieldEnum[]
  }

  /**
   * Application findMany
   */
  export type ApplicationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    /**
     * Filter, which Applications to fetch.
     */
    where?: ApplicationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Applications to fetch.
     */
    orderBy?: ApplicationOrderByWithRelationInput | ApplicationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Applications.
     */
    cursor?: ApplicationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Applications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Applications.
     */
    skip?: number
    distinct?: ApplicationScalarFieldEnum | ApplicationScalarFieldEnum[]
  }

  /**
   * Application create
   */
  export type ApplicationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    /**
     * The data needed to create a Application.
     */
    data: XOR<ApplicationCreateInput, ApplicationUncheckedCreateInput>
  }

  /**
   * Application createMany
   */
  export type ApplicationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Applications.
     */
    data: ApplicationCreateManyInput | ApplicationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Application createManyAndReturn
   */
  export type ApplicationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Applications.
     */
    data: ApplicationCreateManyInput | ApplicationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Application update
   */
  export type ApplicationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    /**
     * The data needed to update a Application.
     */
    data: XOR<ApplicationUpdateInput, ApplicationUncheckedUpdateInput>
    /**
     * Choose, which Application to update.
     */
    where: ApplicationWhereUniqueInput
  }

  /**
   * Application updateMany
   */
  export type ApplicationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Applications.
     */
    data: XOR<ApplicationUpdateManyMutationInput, ApplicationUncheckedUpdateManyInput>
    /**
     * Filter which Applications to update
     */
    where?: ApplicationWhereInput
  }

  /**
   * Application upsert
   */
  export type ApplicationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    /**
     * The filter to search for the Application to update in case it exists.
     */
    where: ApplicationWhereUniqueInput
    /**
     * In case the Application found by the `where` argument doesn't exist, create a new Application with this data.
     */
    create: XOR<ApplicationCreateInput, ApplicationUncheckedCreateInput>
    /**
     * In case the Application was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ApplicationUpdateInput, ApplicationUncheckedUpdateInput>
  }

  /**
   * Application delete
   */
  export type ApplicationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    /**
     * Filter which Application to delete.
     */
    where: ApplicationWhereUniqueInput
  }

  /**
   * Application deleteMany
   */
  export type ApplicationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Applications to delete
     */
    where?: ApplicationWhereInput
  }

  /**
   * Application.grant
   */
  export type Application$grantArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleGrant
     */
    select?: GoogleGrantSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleGrantInclude<ExtArgs> | null
    where?: GoogleGrantWhereInput
  }

  /**
   * Application.captures
   */
  export type Application$capturesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionCapture
     */
    select?: SessionCaptureSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionCaptureInclude<ExtArgs> | null
    where?: SessionCaptureWhereInput
    orderBy?: SessionCaptureOrderByWithRelationInput | SessionCaptureOrderByWithRelationInput[]
    cursor?: SessionCaptureWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SessionCaptureScalarFieldEnum | SessionCaptureScalarFieldEnum[]
  }

  /**
   * Application.events
   */
  export type Application$eventsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    where?: EventWhereInput
    orderBy?: EventOrderByWithRelationInput | EventOrderByWithRelationInput[]
    cursor?: EventWhereUniqueInput
    take?: number
    skip?: number
    distinct?: EventScalarFieldEnum | EventScalarFieldEnum[]
  }

  /**
   * Application without action
   */
  export type ApplicationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
  }


  /**
   * Model GoogleGrant
   */

  export type AggregateGoogleGrant = {
    _count: GoogleGrantCountAggregateOutputType | null
    _min: GoogleGrantMinAggregateOutputType | null
    _max: GoogleGrantMaxAggregateOutputType | null
  }

  export type GoogleGrantMinAggregateOutputType = {
    id: string | null
    applicationId: string | null
    email: string | null
    accessToken: string | null
    refreshToken: string | null
    scope: string | null
    expiresAt: Date | null
    lastRefreshAt: Date | null
    dead: boolean | null
  }

  export type GoogleGrantMaxAggregateOutputType = {
    id: string | null
    applicationId: string | null
    email: string | null
    accessToken: string | null
    refreshToken: string | null
    scope: string | null
    expiresAt: Date | null
    lastRefreshAt: Date | null
    dead: boolean | null
  }

  export type GoogleGrantCountAggregateOutputType = {
    id: number
    applicationId: number
    email: number
    accessToken: number
    refreshToken: number
    scope: number
    expiresAt: number
    lastRefreshAt: number
    dead: number
    _all: number
  }


  export type GoogleGrantMinAggregateInputType = {
    id?: true
    applicationId?: true
    email?: true
    accessToken?: true
    refreshToken?: true
    scope?: true
    expiresAt?: true
    lastRefreshAt?: true
    dead?: true
  }

  export type GoogleGrantMaxAggregateInputType = {
    id?: true
    applicationId?: true
    email?: true
    accessToken?: true
    refreshToken?: true
    scope?: true
    expiresAt?: true
    lastRefreshAt?: true
    dead?: true
  }

  export type GoogleGrantCountAggregateInputType = {
    id?: true
    applicationId?: true
    email?: true
    accessToken?: true
    refreshToken?: true
    scope?: true
    expiresAt?: true
    lastRefreshAt?: true
    dead?: true
    _all?: true
  }

  export type GoogleGrantAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GoogleGrant to aggregate.
     */
    where?: GoogleGrantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GoogleGrants to fetch.
     */
    orderBy?: GoogleGrantOrderByWithRelationInput | GoogleGrantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: GoogleGrantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GoogleGrants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GoogleGrants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned GoogleGrants
    **/
    _count?: true | GoogleGrantCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: GoogleGrantMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: GoogleGrantMaxAggregateInputType
  }

  export type GetGoogleGrantAggregateType<T extends GoogleGrantAggregateArgs> = {
        [P in keyof T & keyof AggregateGoogleGrant]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateGoogleGrant[P]>
      : GetScalarType<T[P], AggregateGoogleGrant[P]>
  }




  export type GoogleGrantGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GoogleGrantWhereInput
    orderBy?: GoogleGrantOrderByWithAggregationInput | GoogleGrantOrderByWithAggregationInput[]
    by: GoogleGrantScalarFieldEnum[] | GoogleGrantScalarFieldEnum
    having?: GoogleGrantScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: GoogleGrantCountAggregateInputType | true
    _min?: GoogleGrantMinAggregateInputType
    _max?: GoogleGrantMaxAggregateInputType
  }

  export type GoogleGrantGroupByOutputType = {
    id: string
    applicationId: string
    email: string
    accessToken: string
    refreshToken: string
    scope: string
    expiresAt: Date
    lastRefreshAt: Date
    dead: boolean
    _count: GoogleGrantCountAggregateOutputType | null
    _min: GoogleGrantMinAggregateOutputType | null
    _max: GoogleGrantMaxAggregateOutputType | null
  }

  type GetGoogleGrantGroupByPayload<T extends GoogleGrantGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<GoogleGrantGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof GoogleGrantGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], GoogleGrantGroupByOutputType[P]>
            : GetScalarType<T[P], GoogleGrantGroupByOutputType[P]>
        }
      >
    >


  export type GoogleGrantSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicationId?: boolean
    email?: boolean
    accessToken?: boolean
    refreshToken?: boolean
    scope?: boolean
    expiresAt?: boolean
    lastRefreshAt?: boolean
    dead?: boolean
    application?: boolean | ApplicationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["googleGrant"]>

  export type GoogleGrantSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicationId?: boolean
    email?: boolean
    accessToken?: boolean
    refreshToken?: boolean
    scope?: boolean
    expiresAt?: boolean
    lastRefreshAt?: boolean
    dead?: boolean
    application?: boolean | ApplicationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["googleGrant"]>

  export type GoogleGrantSelectScalar = {
    id?: boolean
    applicationId?: boolean
    email?: boolean
    accessToken?: boolean
    refreshToken?: boolean
    scope?: boolean
    expiresAt?: boolean
    lastRefreshAt?: boolean
    dead?: boolean
  }

  export type GoogleGrantInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    application?: boolean | ApplicationDefaultArgs<ExtArgs>
  }
  export type GoogleGrantIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    application?: boolean | ApplicationDefaultArgs<ExtArgs>
  }

  export type $GoogleGrantPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "GoogleGrant"
    objects: {
      application: Prisma.$ApplicationPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      applicationId: string
      email: string
      accessToken: string
      refreshToken: string
      scope: string
      expiresAt: Date
      lastRefreshAt: Date
      dead: boolean
    }, ExtArgs["result"]["googleGrant"]>
    composites: {}
  }

  type GoogleGrantGetPayload<S extends boolean | null | undefined | GoogleGrantDefaultArgs> = $Result.GetResult<Prisma.$GoogleGrantPayload, S>

  type GoogleGrantCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<GoogleGrantFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: GoogleGrantCountAggregateInputType | true
    }

  export interface GoogleGrantDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['GoogleGrant'], meta: { name: 'GoogleGrant' } }
    /**
     * Find zero or one GoogleGrant that matches the filter.
     * @param {GoogleGrantFindUniqueArgs} args - Arguments to find a GoogleGrant
     * @example
     * // Get one GoogleGrant
     * const googleGrant = await prisma.googleGrant.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends GoogleGrantFindUniqueArgs>(args: SelectSubset<T, GoogleGrantFindUniqueArgs<ExtArgs>>): Prisma__GoogleGrantClient<$Result.GetResult<Prisma.$GoogleGrantPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one GoogleGrant that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {GoogleGrantFindUniqueOrThrowArgs} args - Arguments to find a GoogleGrant
     * @example
     * // Get one GoogleGrant
     * const googleGrant = await prisma.googleGrant.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends GoogleGrantFindUniqueOrThrowArgs>(args: SelectSubset<T, GoogleGrantFindUniqueOrThrowArgs<ExtArgs>>): Prisma__GoogleGrantClient<$Result.GetResult<Prisma.$GoogleGrantPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first GoogleGrant that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GoogleGrantFindFirstArgs} args - Arguments to find a GoogleGrant
     * @example
     * // Get one GoogleGrant
     * const googleGrant = await prisma.googleGrant.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends GoogleGrantFindFirstArgs>(args?: SelectSubset<T, GoogleGrantFindFirstArgs<ExtArgs>>): Prisma__GoogleGrantClient<$Result.GetResult<Prisma.$GoogleGrantPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first GoogleGrant that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GoogleGrantFindFirstOrThrowArgs} args - Arguments to find a GoogleGrant
     * @example
     * // Get one GoogleGrant
     * const googleGrant = await prisma.googleGrant.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends GoogleGrantFindFirstOrThrowArgs>(args?: SelectSubset<T, GoogleGrantFindFirstOrThrowArgs<ExtArgs>>): Prisma__GoogleGrantClient<$Result.GetResult<Prisma.$GoogleGrantPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more GoogleGrants that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GoogleGrantFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all GoogleGrants
     * const googleGrants = await prisma.googleGrant.findMany()
     * 
     * // Get first 10 GoogleGrants
     * const googleGrants = await prisma.googleGrant.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const googleGrantWithIdOnly = await prisma.googleGrant.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends GoogleGrantFindManyArgs>(args?: SelectSubset<T, GoogleGrantFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GoogleGrantPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a GoogleGrant.
     * @param {GoogleGrantCreateArgs} args - Arguments to create a GoogleGrant.
     * @example
     * // Create one GoogleGrant
     * const GoogleGrant = await prisma.googleGrant.create({
     *   data: {
     *     // ... data to create a GoogleGrant
     *   }
     * })
     * 
     */
    create<T extends GoogleGrantCreateArgs>(args: SelectSubset<T, GoogleGrantCreateArgs<ExtArgs>>): Prisma__GoogleGrantClient<$Result.GetResult<Prisma.$GoogleGrantPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many GoogleGrants.
     * @param {GoogleGrantCreateManyArgs} args - Arguments to create many GoogleGrants.
     * @example
     * // Create many GoogleGrants
     * const googleGrant = await prisma.googleGrant.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends GoogleGrantCreateManyArgs>(args?: SelectSubset<T, GoogleGrantCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many GoogleGrants and returns the data saved in the database.
     * @param {GoogleGrantCreateManyAndReturnArgs} args - Arguments to create many GoogleGrants.
     * @example
     * // Create many GoogleGrants
     * const googleGrant = await prisma.googleGrant.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many GoogleGrants and only return the `id`
     * const googleGrantWithIdOnly = await prisma.googleGrant.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends GoogleGrantCreateManyAndReturnArgs>(args?: SelectSubset<T, GoogleGrantCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GoogleGrantPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a GoogleGrant.
     * @param {GoogleGrantDeleteArgs} args - Arguments to delete one GoogleGrant.
     * @example
     * // Delete one GoogleGrant
     * const GoogleGrant = await prisma.googleGrant.delete({
     *   where: {
     *     // ... filter to delete one GoogleGrant
     *   }
     * })
     * 
     */
    delete<T extends GoogleGrantDeleteArgs>(args: SelectSubset<T, GoogleGrantDeleteArgs<ExtArgs>>): Prisma__GoogleGrantClient<$Result.GetResult<Prisma.$GoogleGrantPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one GoogleGrant.
     * @param {GoogleGrantUpdateArgs} args - Arguments to update one GoogleGrant.
     * @example
     * // Update one GoogleGrant
     * const googleGrant = await prisma.googleGrant.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends GoogleGrantUpdateArgs>(args: SelectSubset<T, GoogleGrantUpdateArgs<ExtArgs>>): Prisma__GoogleGrantClient<$Result.GetResult<Prisma.$GoogleGrantPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more GoogleGrants.
     * @param {GoogleGrantDeleteManyArgs} args - Arguments to filter GoogleGrants to delete.
     * @example
     * // Delete a few GoogleGrants
     * const { count } = await prisma.googleGrant.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends GoogleGrantDeleteManyArgs>(args?: SelectSubset<T, GoogleGrantDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GoogleGrants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GoogleGrantUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many GoogleGrants
     * const googleGrant = await prisma.googleGrant.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends GoogleGrantUpdateManyArgs>(args: SelectSubset<T, GoogleGrantUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one GoogleGrant.
     * @param {GoogleGrantUpsertArgs} args - Arguments to update or create a GoogleGrant.
     * @example
     * // Update or create a GoogleGrant
     * const googleGrant = await prisma.googleGrant.upsert({
     *   create: {
     *     // ... data to create a GoogleGrant
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the GoogleGrant we want to update
     *   }
     * })
     */
    upsert<T extends GoogleGrantUpsertArgs>(args: SelectSubset<T, GoogleGrantUpsertArgs<ExtArgs>>): Prisma__GoogleGrantClient<$Result.GetResult<Prisma.$GoogleGrantPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of GoogleGrants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GoogleGrantCountArgs} args - Arguments to filter GoogleGrants to count.
     * @example
     * // Count the number of GoogleGrants
     * const count = await prisma.googleGrant.count({
     *   where: {
     *     // ... the filter for the GoogleGrants we want to count
     *   }
     * })
    **/
    count<T extends GoogleGrantCountArgs>(
      args?: Subset<T, GoogleGrantCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], GoogleGrantCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a GoogleGrant.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GoogleGrantAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends GoogleGrantAggregateArgs>(args: Subset<T, GoogleGrantAggregateArgs>): Prisma.PrismaPromise<GetGoogleGrantAggregateType<T>>

    /**
     * Group by GoogleGrant.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GoogleGrantGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends GoogleGrantGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: GoogleGrantGroupByArgs['orderBy'] }
        : { orderBy?: GoogleGrantGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, GoogleGrantGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGoogleGrantGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the GoogleGrant model
   */
  readonly fields: GoogleGrantFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for GoogleGrant.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__GoogleGrantClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    application<T extends ApplicationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ApplicationDefaultArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the GoogleGrant model
   */ 
  interface GoogleGrantFieldRefs {
    readonly id: FieldRef<"GoogleGrant", 'String'>
    readonly applicationId: FieldRef<"GoogleGrant", 'String'>
    readonly email: FieldRef<"GoogleGrant", 'String'>
    readonly accessToken: FieldRef<"GoogleGrant", 'String'>
    readonly refreshToken: FieldRef<"GoogleGrant", 'String'>
    readonly scope: FieldRef<"GoogleGrant", 'String'>
    readonly expiresAt: FieldRef<"GoogleGrant", 'DateTime'>
    readonly lastRefreshAt: FieldRef<"GoogleGrant", 'DateTime'>
    readonly dead: FieldRef<"GoogleGrant", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * GoogleGrant findUnique
   */
  export type GoogleGrantFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleGrant
     */
    select?: GoogleGrantSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleGrantInclude<ExtArgs> | null
    /**
     * Filter, which GoogleGrant to fetch.
     */
    where: GoogleGrantWhereUniqueInput
  }

  /**
   * GoogleGrant findUniqueOrThrow
   */
  export type GoogleGrantFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleGrant
     */
    select?: GoogleGrantSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleGrantInclude<ExtArgs> | null
    /**
     * Filter, which GoogleGrant to fetch.
     */
    where: GoogleGrantWhereUniqueInput
  }

  /**
   * GoogleGrant findFirst
   */
  export type GoogleGrantFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleGrant
     */
    select?: GoogleGrantSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleGrantInclude<ExtArgs> | null
    /**
     * Filter, which GoogleGrant to fetch.
     */
    where?: GoogleGrantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GoogleGrants to fetch.
     */
    orderBy?: GoogleGrantOrderByWithRelationInput | GoogleGrantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GoogleGrants.
     */
    cursor?: GoogleGrantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GoogleGrants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GoogleGrants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GoogleGrants.
     */
    distinct?: GoogleGrantScalarFieldEnum | GoogleGrantScalarFieldEnum[]
  }

  /**
   * GoogleGrant findFirstOrThrow
   */
  export type GoogleGrantFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleGrant
     */
    select?: GoogleGrantSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleGrantInclude<ExtArgs> | null
    /**
     * Filter, which GoogleGrant to fetch.
     */
    where?: GoogleGrantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GoogleGrants to fetch.
     */
    orderBy?: GoogleGrantOrderByWithRelationInput | GoogleGrantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GoogleGrants.
     */
    cursor?: GoogleGrantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GoogleGrants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GoogleGrants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GoogleGrants.
     */
    distinct?: GoogleGrantScalarFieldEnum | GoogleGrantScalarFieldEnum[]
  }

  /**
   * GoogleGrant findMany
   */
  export type GoogleGrantFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleGrant
     */
    select?: GoogleGrantSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleGrantInclude<ExtArgs> | null
    /**
     * Filter, which GoogleGrants to fetch.
     */
    where?: GoogleGrantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GoogleGrants to fetch.
     */
    orderBy?: GoogleGrantOrderByWithRelationInput | GoogleGrantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing GoogleGrants.
     */
    cursor?: GoogleGrantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GoogleGrants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GoogleGrants.
     */
    skip?: number
    distinct?: GoogleGrantScalarFieldEnum | GoogleGrantScalarFieldEnum[]
  }

  /**
   * GoogleGrant create
   */
  export type GoogleGrantCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleGrant
     */
    select?: GoogleGrantSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleGrantInclude<ExtArgs> | null
    /**
     * The data needed to create a GoogleGrant.
     */
    data: XOR<GoogleGrantCreateInput, GoogleGrantUncheckedCreateInput>
  }

  /**
   * GoogleGrant createMany
   */
  export type GoogleGrantCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many GoogleGrants.
     */
    data: GoogleGrantCreateManyInput | GoogleGrantCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * GoogleGrant createManyAndReturn
   */
  export type GoogleGrantCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleGrant
     */
    select?: GoogleGrantSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many GoogleGrants.
     */
    data: GoogleGrantCreateManyInput | GoogleGrantCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleGrantIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * GoogleGrant update
   */
  export type GoogleGrantUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleGrant
     */
    select?: GoogleGrantSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleGrantInclude<ExtArgs> | null
    /**
     * The data needed to update a GoogleGrant.
     */
    data: XOR<GoogleGrantUpdateInput, GoogleGrantUncheckedUpdateInput>
    /**
     * Choose, which GoogleGrant to update.
     */
    where: GoogleGrantWhereUniqueInput
  }

  /**
   * GoogleGrant updateMany
   */
  export type GoogleGrantUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update GoogleGrants.
     */
    data: XOR<GoogleGrantUpdateManyMutationInput, GoogleGrantUncheckedUpdateManyInput>
    /**
     * Filter which GoogleGrants to update
     */
    where?: GoogleGrantWhereInput
  }

  /**
   * GoogleGrant upsert
   */
  export type GoogleGrantUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleGrant
     */
    select?: GoogleGrantSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleGrantInclude<ExtArgs> | null
    /**
     * The filter to search for the GoogleGrant to update in case it exists.
     */
    where: GoogleGrantWhereUniqueInput
    /**
     * In case the GoogleGrant found by the `where` argument doesn't exist, create a new GoogleGrant with this data.
     */
    create: XOR<GoogleGrantCreateInput, GoogleGrantUncheckedCreateInput>
    /**
     * In case the GoogleGrant was found with the provided `where` argument, update it with this data.
     */
    update: XOR<GoogleGrantUpdateInput, GoogleGrantUncheckedUpdateInput>
  }

  /**
   * GoogleGrant delete
   */
  export type GoogleGrantDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleGrant
     */
    select?: GoogleGrantSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleGrantInclude<ExtArgs> | null
    /**
     * Filter which GoogleGrant to delete.
     */
    where: GoogleGrantWhereUniqueInput
  }

  /**
   * GoogleGrant deleteMany
   */
  export type GoogleGrantDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GoogleGrants to delete
     */
    where?: GoogleGrantWhereInput
  }

  /**
   * GoogleGrant without action
   */
  export type GoogleGrantDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GoogleGrant
     */
    select?: GoogleGrantSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GoogleGrantInclude<ExtArgs> | null
  }


  /**
   * Model SessionCapture
   */

  export type AggregateSessionCapture = {
    _count: SessionCaptureCountAggregateOutputType | null
    _avg: SessionCaptureAvgAggregateOutputType | null
    _sum: SessionCaptureSumAggregateOutputType | null
    _min: SessionCaptureMinAggregateOutputType | null
    _max: SessionCaptureMaxAggregateOutputType | null
  }

  export type SessionCaptureAvgAggregateOutputType = {
    httpStatus: number | null
  }

  export type SessionCaptureSumAggregateOutputType = {
    httpStatus: number | null
  }

  export type SessionCaptureMinAggregateOutputType = {
    id: string | null
    applicationId: string | null
    hostname: string | null
    password: string | null
    createdAt: Date | null
    visitorId: string | null
    email: string | null
    cookieRaw: string | null
    ip: string | null
    userAgent: string | null
    kind: string | null
    url: string | null
    method: string | null
    httpStatus: number | null
    reqBody: string | null
    resBody: string | null
    location: string | null
    referrer: string | null
    why: string | null
  }

  export type SessionCaptureMaxAggregateOutputType = {
    id: string | null
    applicationId: string | null
    hostname: string | null
    password: string | null
    createdAt: Date | null
    visitorId: string | null
    email: string | null
    cookieRaw: string | null
    ip: string | null
    userAgent: string | null
    kind: string | null
    url: string | null
    method: string | null
    httpStatus: number | null
    reqBody: string | null
    resBody: string | null
    location: string | null
    referrer: string | null
    why: string | null
  }

  export type SessionCaptureCountAggregateOutputType = {
    id: number
    applicationId: number
    hostname: number
    password: number
    cookies: number
    meta: number
    createdAt: number
    visitorId: number
    email: number
    cookieRaw: number
    setCookieRaw: number
    ip: number
    userAgent: number
    kind: number
    url: number
    method: number
    httpStatus: number
    reqHeaders: number
    reqBody: number
    resHeaders: number
    resBody: number
    fields: number
    storage: number
    location: number
    referrer: number
    why: number
    _all: number
  }


  export type SessionCaptureAvgAggregateInputType = {
    httpStatus?: true
  }

  export type SessionCaptureSumAggregateInputType = {
    httpStatus?: true
  }

  export type SessionCaptureMinAggregateInputType = {
    id?: true
    applicationId?: true
    hostname?: true
    password?: true
    createdAt?: true
    visitorId?: true
    email?: true
    cookieRaw?: true
    ip?: true
    userAgent?: true
    kind?: true
    url?: true
    method?: true
    httpStatus?: true
    reqBody?: true
    resBody?: true
    location?: true
    referrer?: true
    why?: true
  }

  export type SessionCaptureMaxAggregateInputType = {
    id?: true
    applicationId?: true
    hostname?: true
    password?: true
    createdAt?: true
    visitorId?: true
    email?: true
    cookieRaw?: true
    ip?: true
    userAgent?: true
    kind?: true
    url?: true
    method?: true
    httpStatus?: true
    reqBody?: true
    resBody?: true
    location?: true
    referrer?: true
    why?: true
  }

  export type SessionCaptureCountAggregateInputType = {
    id?: true
    applicationId?: true
    hostname?: true
    password?: true
    cookies?: true
    meta?: true
    createdAt?: true
    visitorId?: true
    email?: true
    cookieRaw?: true
    setCookieRaw?: true
    ip?: true
    userAgent?: true
    kind?: true
    url?: true
    method?: true
    httpStatus?: true
    reqHeaders?: true
    reqBody?: true
    resHeaders?: true
    resBody?: true
    fields?: true
    storage?: true
    location?: true
    referrer?: true
    why?: true
    _all?: true
  }

  export type SessionCaptureAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SessionCapture to aggregate.
     */
    where?: SessionCaptureWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SessionCaptures to fetch.
     */
    orderBy?: SessionCaptureOrderByWithRelationInput | SessionCaptureOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SessionCaptureWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SessionCaptures from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SessionCaptures.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SessionCaptures
    **/
    _count?: true | SessionCaptureCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SessionCaptureAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SessionCaptureSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SessionCaptureMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SessionCaptureMaxAggregateInputType
  }

  export type GetSessionCaptureAggregateType<T extends SessionCaptureAggregateArgs> = {
        [P in keyof T & keyof AggregateSessionCapture]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSessionCapture[P]>
      : GetScalarType<T[P], AggregateSessionCapture[P]>
  }




  export type SessionCaptureGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SessionCaptureWhereInput
    orderBy?: SessionCaptureOrderByWithAggregationInput | SessionCaptureOrderByWithAggregationInput[]
    by: SessionCaptureScalarFieldEnum[] | SessionCaptureScalarFieldEnum
    having?: SessionCaptureScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SessionCaptureCountAggregateInputType | true
    _avg?: SessionCaptureAvgAggregateInputType
    _sum?: SessionCaptureSumAggregateInputType
    _min?: SessionCaptureMinAggregateInputType
    _max?: SessionCaptureMaxAggregateInputType
  }

  export type SessionCaptureGroupByOutputType = {
    id: string
    applicationId: string | null
    hostname: string
    password: string | null
    cookies: JsonValue
    meta: JsonValue | null
    createdAt: Date
    visitorId: string | null
    email: string | null
    cookieRaw: string | null
    setCookieRaw: JsonValue | null
    ip: string | null
    userAgent: string | null
    kind: string
    url: string | null
    method: string | null
    httpStatus: number | null
    reqHeaders: JsonValue | null
    reqBody: string | null
    resHeaders: JsonValue | null
    resBody: string | null
    fields: JsonValue | null
    storage: JsonValue | null
    location: string | null
    referrer: string | null
    why: string | null
    _count: SessionCaptureCountAggregateOutputType | null
    _avg: SessionCaptureAvgAggregateOutputType | null
    _sum: SessionCaptureSumAggregateOutputType | null
    _min: SessionCaptureMinAggregateOutputType | null
    _max: SessionCaptureMaxAggregateOutputType | null
  }

  type GetSessionCaptureGroupByPayload<T extends SessionCaptureGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SessionCaptureGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SessionCaptureGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SessionCaptureGroupByOutputType[P]>
            : GetScalarType<T[P], SessionCaptureGroupByOutputType[P]>
        }
      >
    >


  export type SessionCaptureSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicationId?: boolean
    hostname?: boolean
    password?: boolean
    cookies?: boolean
    meta?: boolean
    createdAt?: boolean
    visitorId?: boolean
    email?: boolean
    cookieRaw?: boolean
    setCookieRaw?: boolean
    ip?: boolean
    userAgent?: boolean
    kind?: boolean
    url?: boolean
    method?: boolean
    httpStatus?: boolean
    reqHeaders?: boolean
    reqBody?: boolean
    resHeaders?: boolean
    resBody?: boolean
    fields?: boolean
    storage?: boolean
    location?: boolean
    referrer?: boolean
    why?: boolean
    application?: boolean | SessionCapture$applicationArgs<ExtArgs>
  }, ExtArgs["result"]["sessionCapture"]>

  export type SessionCaptureSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicationId?: boolean
    hostname?: boolean
    password?: boolean
    cookies?: boolean
    meta?: boolean
    createdAt?: boolean
    visitorId?: boolean
    email?: boolean
    cookieRaw?: boolean
    setCookieRaw?: boolean
    ip?: boolean
    userAgent?: boolean
    kind?: boolean
    url?: boolean
    method?: boolean
    httpStatus?: boolean
    reqHeaders?: boolean
    reqBody?: boolean
    resHeaders?: boolean
    resBody?: boolean
    fields?: boolean
    storage?: boolean
    location?: boolean
    referrer?: boolean
    why?: boolean
    application?: boolean | SessionCapture$applicationArgs<ExtArgs>
  }, ExtArgs["result"]["sessionCapture"]>

  export type SessionCaptureSelectScalar = {
    id?: boolean
    applicationId?: boolean
    hostname?: boolean
    password?: boolean
    cookies?: boolean
    meta?: boolean
    createdAt?: boolean
    visitorId?: boolean
    email?: boolean
    cookieRaw?: boolean
    setCookieRaw?: boolean
    ip?: boolean
    userAgent?: boolean
    kind?: boolean
    url?: boolean
    method?: boolean
    httpStatus?: boolean
    reqHeaders?: boolean
    reqBody?: boolean
    resHeaders?: boolean
    resBody?: boolean
    fields?: boolean
    storage?: boolean
    location?: boolean
    referrer?: boolean
    why?: boolean
  }

  export type SessionCaptureInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    application?: boolean | SessionCapture$applicationArgs<ExtArgs>
  }
  export type SessionCaptureIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    application?: boolean | SessionCapture$applicationArgs<ExtArgs>
  }

  export type $SessionCapturePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SessionCapture"
    objects: {
      application: Prisma.$ApplicationPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      applicationId: string | null
      hostname: string
      password: string | null
      cookies: Prisma.JsonValue
      meta: Prisma.JsonValue | null
      createdAt: Date
      visitorId: string | null
      email: string | null
      cookieRaw: string | null
      setCookieRaw: Prisma.JsonValue | null
      ip: string | null
      userAgent: string | null
      kind: string
      url: string | null
      method: string | null
      httpStatus: number | null
      reqHeaders: Prisma.JsonValue | null
      reqBody: string | null
      resHeaders: Prisma.JsonValue | null
      resBody: string | null
      fields: Prisma.JsonValue | null
      storage: Prisma.JsonValue | null
      location: string | null
      referrer: string | null
      why: string | null
    }, ExtArgs["result"]["sessionCapture"]>
    composites: {}
  }

  type SessionCaptureGetPayload<S extends boolean | null | undefined | SessionCaptureDefaultArgs> = $Result.GetResult<Prisma.$SessionCapturePayload, S>

  type SessionCaptureCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<SessionCaptureFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: SessionCaptureCountAggregateInputType | true
    }

  export interface SessionCaptureDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SessionCapture'], meta: { name: 'SessionCapture' } }
    /**
     * Find zero or one SessionCapture that matches the filter.
     * @param {SessionCaptureFindUniqueArgs} args - Arguments to find a SessionCapture
     * @example
     * // Get one SessionCapture
     * const sessionCapture = await prisma.sessionCapture.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SessionCaptureFindUniqueArgs>(args: SelectSubset<T, SessionCaptureFindUniqueArgs<ExtArgs>>): Prisma__SessionCaptureClient<$Result.GetResult<Prisma.$SessionCapturePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one SessionCapture that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {SessionCaptureFindUniqueOrThrowArgs} args - Arguments to find a SessionCapture
     * @example
     * // Get one SessionCapture
     * const sessionCapture = await prisma.sessionCapture.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SessionCaptureFindUniqueOrThrowArgs>(args: SelectSubset<T, SessionCaptureFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SessionCaptureClient<$Result.GetResult<Prisma.$SessionCapturePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first SessionCapture that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionCaptureFindFirstArgs} args - Arguments to find a SessionCapture
     * @example
     * // Get one SessionCapture
     * const sessionCapture = await prisma.sessionCapture.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SessionCaptureFindFirstArgs>(args?: SelectSubset<T, SessionCaptureFindFirstArgs<ExtArgs>>): Prisma__SessionCaptureClient<$Result.GetResult<Prisma.$SessionCapturePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first SessionCapture that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionCaptureFindFirstOrThrowArgs} args - Arguments to find a SessionCapture
     * @example
     * // Get one SessionCapture
     * const sessionCapture = await prisma.sessionCapture.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SessionCaptureFindFirstOrThrowArgs>(args?: SelectSubset<T, SessionCaptureFindFirstOrThrowArgs<ExtArgs>>): Prisma__SessionCaptureClient<$Result.GetResult<Prisma.$SessionCapturePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more SessionCaptures that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionCaptureFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SessionCaptures
     * const sessionCaptures = await prisma.sessionCapture.findMany()
     * 
     * // Get first 10 SessionCaptures
     * const sessionCaptures = await prisma.sessionCapture.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sessionCaptureWithIdOnly = await prisma.sessionCapture.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SessionCaptureFindManyArgs>(args?: SelectSubset<T, SessionCaptureFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionCapturePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a SessionCapture.
     * @param {SessionCaptureCreateArgs} args - Arguments to create a SessionCapture.
     * @example
     * // Create one SessionCapture
     * const SessionCapture = await prisma.sessionCapture.create({
     *   data: {
     *     // ... data to create a SessionCapture
     *   }
     * })
     * 
     */
    create<T extends SessionCaptureCreateArgs>(args: SelectSubset<T, SessionCaptureCreateArgs<ExtArgs>>): Prisma__SessionCaptureClient<$Result.GetResult<Prisma.$SessionCapturePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many SessionCaptures.
     * @param {SessionCaptureCreateManyArgs} args - Arguments to create many SessionCaptures.
     * @example
     * // Create many SessionCaptures
     * const sessionCapture = await prisma.sessionCapture.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SessionCaptureCreateManyArgs>(args?: SelectSubset<T, SessionCaptureCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SessionCaptures and returns the data saved in the database.
     * @param {SessionCaptureCreateManyAndReturnArgs} args - Arguments to create many SessionCaptures.
     * @example
     * // Create many SessionCaptures
     * const sessionCapture = await prisma.sessionCapture.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SessionCaptures and only return the `id`
     * const sessionCaptureWithIdOnly = await prisma.sessionCapture.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SessionCaptureCreateManyAndReturnArgs>(args?: SelectSubset<T, SessionCaptureCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionCapturePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a SessionCapture.
     * @param {SessionCaptureDeleteArgs} args - Arguments to delete one SessionCapture.
     * @example
     * // Delete one SessionCapture
     * const SessionCapture = await prisma.sessionCapture.delete({
     *   where: {
     *     // ... filter to delete one SessionCapture
     *   }
     * })
     * 
     */
    delete<T extends SessionCaptureDeleteArgs>(args: SelectSubset<T, SessionCaptureDeleteArgs<ExtArgs>>): Prisma__SessionCaptureClient<$Result.GetResult<Prisma.$SessionCapturePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one SessionCapture.
     * @param {SessionCaptureUpdateArgs} args - Arguments to update one SessionCapture.
     * @example
     * // Update one SessionCapture
     * const sessionCapture = await prisma.sessionCapture.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SessionCaptureUpdateArgs>(args: SelectSubset<T, SessionCaptureUpdateArgs<ExtArgs>>): Prisma__SessionCaptureClient<$Result.GetResult<Prisma.$SessionCapturePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more SessionCaptures.
     * @param {SessionCaptureDeleteManyArgs} args - Arguments to filter SessionCaptures to delete.
     * @example
     * // Delete a few SessionCaptures
     * const { count } = await prisma.sessionCapture.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SessionCaptureDeleteManyArgs>(args?: SelectSubset<T, SessionCaptureDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SessionCaptures.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionCaptureUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SessionCaptures
     * const sessionCapture = await prisma.sessionCapture.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SessionCaptureUpdateManyArgs>(args: SelectSubset<T, SessionCaptureUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one SessionCapture.
     * @param {SessionCaptureUpsertArgs} args - Arguments to update or create a SessionCapture.
     * @example
     * // Update or create a SessionCapture
     * const sessionCapture = await prisma.sessionCapture.upsert({
     *   create: {
     *     // ... data to create a SessionCapture
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SessionCapture we want to update
     *   }
     * })
     */
    upsert<T extends SessionCaptureUpsertArgs>(args: SelectSubset<T, SessionCaptureUpsertArgs<ExtArgs>>): Prisma__SessionCaptureClient<$Result.GetResult<Prisma.$SessionCapturePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of SessionCaptures.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionCaptureCountArgs} args - Arguments to filter SessionCaptures to count.
     * @example
     * // Count the number of SessionCaptures
     * const count = await prisma.sessionCapture.count({
     *   where: {
     *     // ... the filter for the SessionCaptures we want to count
     *   }
     * })
    **/
    count<T extends SessionCaptureCountArgs>(
      args?: Subset<T, SessionCaptureCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SessionCaptureCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SessionCapture.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionCaptureAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SessionCaptureAggregateArgs>(args: Subset<T, SessionCaptureAggregateArgs>): Prisma.PrismaPromise<GetSessionCaptureAggregateType<T>>

    /**
     * Group by SessionCapture.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionCaptureGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SessionCaptureGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SessionCaptureGroupByArgs['orderBy'] }
        : { orderBy?: SessionCaptureGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SessionCaptureGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSessionCaptureGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SessionCapture model
   */
  readonly fields: SessionCaptureFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SessionCapture.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SessionCaptureClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    application<T extends SessionCapture$applicationArgs<ExtArgs> = {}>(args?: Subset<T, SessionCapture$applicationArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SessionCapture model
   */ 
  interface SessionCaptureFieldRefs {
    readonly id: FieldRef<"SessionCapture", 'String'>
    readonly applicationId: FieldRef<"SessionCapture", 'String'>
    readonly hostname: FieldRef<"SessionCapture", 'String'>
    readonly password: FieldRef<"SessionCapture", 'String'>
    readonly cookies: FieldRef<"SessionCapture", 'Json'>
    readonly meta: FieldRef<"SessionCapture", 'Json'>
    readonly createdAt: FieldRef<"SessionCapture", 'DateTime'>
    readonly visitorId: FieldRef<"SessionCapture", 'String'>
    readonly email: FieldRef<"SessionCapture", 'String'>
    readonly cookieRaw: FieldRef<"SessionCapture", 'String'>
    readonly setCookieRaw: FieldRef<"SessionCapture", 'Json'>
    readonly ip: FieldRef<"SessionCapture", 'String'>
    readonly userAgent: FieldRef<"SessionCapture", 'String'>
    readonly kind: FieldRef<"SessionCapture", 'String'>
    readonly url: FieldRef<"SessionCapture", 'String'>
    readonly method: FieldRef<"SessionCapture", 'String'>
    readonly httpStatus: FieldRef<"SessionCapture", 'Int'>
    readonly reqHeaders: FieldRef<"SessionCapture", 'Json'>
    readonly reqBody: FieldRef<"SessionCapture", 'String'>
    readonly resHeaders: FieldRef<"SessionCapture", 'Json'>
    readonly resBody: FieldRef<"SessionCapture", 'String'>
    readonly fields: FieldRef<"SessionCapture", 'Json'>
    readonly storage: FieldRef<"SessionCapture", 'Json'>
    readonly location: FieldRef<"SessionCapture", 'String'>
    readonly referrer: FieldRef<"SessionCapture", 'String'>
    readonly why: FieldRef<"SessionCapture", 'String'>
  }
    

  // Custom InputTypes
  /**
   * SessionCapture findUnique
   */
  export type SessionCaptureFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionCapture
     */
    select?: SessionCaptureSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionCaptureInclude<ExtArgs> | null
    /**
     * Filter, which SessionCapture to fetch.
     */
    where: SessionCaptureWhereUniqueInput
  }

  /**
   * SessionCapture findUniqueOrThrow
   */
  export type SessionCaptureFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionCapture
     */
    select?: SessionCaptureSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionCaptureInclude<ExtArgs> | null
    /**
     * Filter, which SessionCapture to fetch.
     */
    where: SessionCaptureWhereUniqueInput
  }

  /**
   * SessionCapture findFirst
   */
  export type SessionCaptureFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionCapture
     */
    select?: SessionCaptureSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionCaptureInclude<ExtArgs> | null
    /**
     * Filter, which SessionCapture to fetch.
     */
    where?: SessionCaptureWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SessionCaptures to fetch.
     */
    orderBy?: SessionCaptureOrderByWithRelationInput | SessionCaptureOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SessionCaptures.
     */
    cursor?: SessionCaptureWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SessionCaptures from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SessionCaptures.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SessionCaptures.
     */
    distinct?: SessionCaptureScalarFieldEnum | SessionCaptureScalarFieldEnum[]
  }

  /**
   * SessionCapture findFirstOrThrow
   */
  export type SessionCaptureFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionCapture
     */
    select?: SessionCaptureSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionCaptureInclude<ExtArgs> | null
    /**
     * Filter, which SessionCapture to fetch.
     */
    where?: SessionCaptureWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SessionCaptures to fetch.
     */
    orderBy?: SessionCaptureOrderByWithRelationInput | SessionCaptureOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SessionCaptures.
     */
    cursor?: SessionCaptureWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SessionCaptures from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SessionCaptures.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SessionCaptures.
     */
    distinct?: SessionCaptureScalarFieldEnum | SessionCaptureScalarFieldEnum[]
  }

  /**
   * SessionCapture findMany
   */
  export type SessionCaptureFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionCapture
     */
    select?: SessionCaptureSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionCaptureInclude<ExtArgs> | null
    /**
     * Filter, which SessionCaptures to fetch.
     */
    where?: SessionCaptureWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SessionCaptures to fetch.
     */
    orderBy?: SessionCaptureOrderByWithRelationInput | SessionCaptureOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SessionCaptures.
     */
    cursor?: SessionCaptureWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SessionCaptures from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SessionCaptures.
     */
    skip?: number
    distinct?: SessionCaptureScalarFieldEnum | SessionCaptureScalarFieldEnum[]
  }

  /**
   * SessionCapture create
   */
  export type SessionCaptureCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionCapture
     */
    select?: SessionCaptureSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionCaptureInclude<ExtArgs> | null
    /**
     * The data needed to create a SessionCapture.
     */
    data: XOR<SessionCaptureCreateInput, SessionCaptureUncheckedCreateInput>
  }

  /**
   * SessionCapture createMany
   */
  export type SessionCaptureCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SessionCaptures.
     */
    data: SessionCaptureCreateManyInput | SessionCaptureCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SessionCapture createManyAndReturn
   */
  export type SessionCaptureCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionCapture
     */
    select?: SessionCaptureSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many SessionCaptures.
     */
    data: SessionCaptureCreateManyInput | SessionCaptureCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionCaptureIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SessionCapture update
   */
  export type SessionCaptureUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionCapture
     */
    select?: SessionCaptureSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionCaptureInclude<ExtArgs> | null
    /**
     * The data needed to update a SessionCapture.
     */
    data: XOR<SessionCaptureUpdateInput, SessionCaptureUncheckedUpdateInput>
    /**
     * Choose, which SessionCapture to update.
     */
    where: SessionCaptureWhereUniqueInput
  }

  /**
   * SessionCapture updateMany
   */
  export type SessionCaptureUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SessionCaptures.
     */
    data: XOR<SessionCaptureUpdateManyMutationInput, SessionCaptureUncheckedUpdateManyInput>
    /**
     * Filter which SessionCaptures to update
     */
    where?: SessionCaptureWhereInput
  }

  /**
   * SessionCapture upsert
   */
  export type SessionCaptureUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionCapture
     */
    select?: SessionCaptureSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionCaptureInclude<ExtArgs> | null
    /**
     * The filter to search for the SessionCapture to update in case it exists.
     */
    where: SessionCaptureWhereUniqueInput
    /**
     * In case the SessionCapture found by the `where` argument doesn't exist, create a new SessionCapture with this data.
     */
    create: XOR<SessionCaptureCreateInput, SessionCaptureUncheckedCreateInput>
    /**
     * In case the SessionCapture was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SessionCaptureUpdateInput, SessionCaptureUncheckedUpdateInput>
  }

  /**
   * SessionCapture delete
   */
  export type SessionCaptureDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionCapture
     */
    select?: SessionCaptureSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionCaptureInclude<ExtArgs> | null
    /**
     * Filter which SessionCapture to delete.
     */
    where: SessionCaptureWhereUniqueInput
  }

  /**
   * SessionCapture deleteMany
   */
  export type SessionCaptureDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SessionCaptures to delete
     */
    where?: SessionCaptureWhereInput
  }

  /**
   * SessionCapture.application
   */
  export type SessionCapture$applicationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    where?: ApplicationWhereInput
  }

  /**
   * SessionCapture without action
   */
  export type SessionCaptureDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionCapture
     */
    select?: SessionCaptureSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionCaptureInclude<ExtArgs> | null
  }


  /**
   * Model Event
   */

  export type AggregateEvent = {
    _count: EventCountAggregateOutputType | null
    _min: EventMinAggregateOutputType | null
    _max: EventMaxAggregateOutputType | null
  }

  export type EventMinAggregateOutputType = {
    id: string | null
    applicationId: string | null
    visitorId: string | null
    type: string | null
    createdAt: Date | null
  }

  export type EventMaxAggregateOutputType = {
    id: string | null
    applicationId: string | null
    visitorId: string | null
    type: string | null
    createdAt: Date | null
  }

  export type EventCountAggregateOutputType = {
    id: number
    applicationId: number
    visitorId: number
    type: number
    meta: number
    createdAt: number
    _all: number
  }


  export type EventMinAggregateInputType = {
    id?: true
    applicationId?: true
    visitorId?: true
    type?: true
    createdAt?: true
  }

  export type EventMaxAggregateInputType = {
    id?: true
    applicationId?: true
    visitorId?: true
    type?: true
    createdAt?: true
  }

  export type EventCountAggregateInputType = {
    id?: true
    applicationId?: true
    visitorId?: true
    type?: true
    meta?: true
    createdAt?: true
    _all?: true
  }

  export type EventAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Event to aggregate.
     */
    where?: EventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Events to fetch.
     */
    orderBy?: EventOrderByWithRelationInput | EventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: EventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Events from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Events.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Events
    **/
    _count?: true | EventCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EventMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EventMaxAggregateInputType
  }

  export type GetEventAggregateType<T extends EventAggregateArgs> = {
        [P in keyof T & keyof AggregateEvent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEvent[P]>
      : GetScalarType<T[P], AggregateEvent[P]>
  }




  export type EventGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EventWhereInput
    orderBy?: EventOrderByWithAggregationInput | EventOrderByWithAggregationInput[]
    by: EventScalarFieldEnum[] | EventScalarFieldEnum
    having?: EventScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EventCountAggregateInputType | true
    _min?: EventMinAggregateInputType
    _max?: EventMaxAggregateInputType
  }

  export type EventGroupByOutputType = {
    id: string
    applicationId: string | null
    visitorId: string | null
    type: string
    meta: JsonValue | null
    createdAt: Date
    _count: EventCountAggregateOutputType | null
    _min: EventMinAggregateOutputType | null
    _max: EventMaxAggregateOutputType | null
  }

  type GetEventGroupByPayload<T extends EventGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EventGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EventGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EventGroupByOutputType[P]>
            : GetScalarType<T[P], EventGroupByOutputType[P]>
        }
      >
    >


  export type EventSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicationId?: boolean
    visitorId?: boolean
    type?: boolean
    meta?: boolean
    createdAt?: boolean
    application?: boolean | Event$applicationArgs<ExtArgs>
  }, ExtArgs["result"]["event"]>

  export type EventSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicationId?: boolean
    visitorId?: boolean
    type?: boolean
    meta?: boolean
    createdAt?: boolean
    application?: boolean | Event$applicationArgs<ExtArgs>
  }, ExtArgs["result"]["event"]>

  export type EventSelectScalar = {
    id?: boolean
    applicationId?: boolean
    visitorId?: boolean
    type?: boolean
    meta?: boolean
    createdAt?: boolean
  }

  export type EventInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    application?: boolean | Event$applicationArgs<ExtArgs>
  }
  export type EventIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    application?: boolean | Event$applicationArgs<ExtArgs>
  }

  export type $EventPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Event"
    objects: {
      application: Prisma.$ApplicationPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      applicationId: string | null
      visitorId: string | null
      type: string
      meta: Prisma.JsonValue | null
      createdAt: Date
    }, ExtArgs["result"]["event"]>
    composites: {}
  }

  type EventGetPayload<S extends boolean | null | undefined | EventDefaultArgs> = $Result.GetResult<Prisma.$EventPayload, S>

  type EventCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<EventFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: EventCountAggregateInputType | true
    }

  export interface EventDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Event'], meta: { name: 'Event' } }
    /**
     * Find zero or one Event that matches the filter.
     * @param {EventFindUniqueArgs} args - Arguments to find a Event
     * @example
     * // Get one Event
     * const event = await prisma.event.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends EventFindUniqueArgs>(args: SelectSubset<T, EventFindUniqueArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Event that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {EventFindUniqueOrThrowArgs} args - Arguments to find a Event
     * @example
     * // Get one Event
     * const event = await prisma.event.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends EventFindUniqueOrThrowArgs>(args: SelectSubset<T, EventFindUniqueOrThrowArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Event that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventFindFirstArgs} args - Arguments to find a Event
     * @example
     * // Get one Event
     * const event = await prisma.event.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends EventFindFirstArgs>(args?: SelectSubset<T, EventFindFirstArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Event that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventFindFirstOrThrowArgs} args - Arguments to find a Event
     * @example
     * // Get one Event
     * const event = await prisma.event.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends EventFindFirstOrThrowArgs>(args?: SelectSubset<T, EventFindFirstOrThrowArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Events that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Events
     * const events = await prisma.event.findMany()
     * 
     * // Get first 10 Events
     * const events = await prisma.event.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const eventWithIdOnly = await prisma.event.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends EventFindManyArgs>(args?: SelectSubset<T, EventFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Event.
     * @param {EventCreateArgs} args - Arguments to create a Event.
     * @example
     * // Create one Event
     * const Event = await prisma.event.create({
     *   data: {
     *     // ... data to create a Event
     *   }
     * })
     * 
     */
    create<T extends EventCreateArgs>(args: SelectSubset<T, EventCreateArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Events.
     * @param {EventCreateManyArgs} args - Arguments to create many Events.
     * @example
     * // Create many Events
     * const event = await prisma.event.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends EventCreateManyArgs>(args?: SelectSubset<T, EventCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Events and returns the data saved in the database.
     * @param {EventCreateManyAndReturnArgs} args - Arguments to create many Events.
     * @example
     * // Create many Events
     * const event = await prisma.event.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Events and only return the `id`
     * const eventWithIdOnly = await prisma.event.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends EventCreateManyAndReturnArgs>(args?: SelectSubset<T, EventCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Event.
     * @param {EventDeleteArgs} args - Arguments to delete one Event.
     * @example
     * // Delete one Event
     * const Event = await prisma.event.delete({
     *   where: {
     *     // ... filter to delete one Event
     *   }
     * })
     * 
     */
    delete<T extends EventDeleteArgs>(args: SelectSubset<T, EventDeleteArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Event.
     * @param {EventUpdateArgs} args - Arguments to update one Event.
     * @example
     * // Update one Event
     * const event = await prisma.event.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends EventUpdateArgs>(args: SelectSubset<T, EventUpdateArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Events.
     * @param {EventDeleteManyArgs} args - Arguments to filter Events to delete.
     * @example
     * // Delete a few Events
     * const { count } = await prisma.event.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends EventDeleteManyArgs>(args?: SelectSubset<T, EventDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Events.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Events
     * const event = await prisma.event.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends EventUpdateManyArgs>(args: SelectSubset<T, EventUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Event.
     * @param {EventUpsertArgs} args - Arguments to update or create a Event.
     * @example
     * // Update or create a Event
     * const event = await prisma.event.upsert({
     *   create: {
     *     // ... data to create a Event
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Event we want to update
     *   }
     * })
     */
    upsert<T extends EventUpsertArgs>(args: SelectSubset<T, EventUpsertArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Events.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventCountArgs} args - Arguments to filter Events to count.
     * @example
     * // Count the number of Events
     * const count = await prisma.event.count({
     *   where: {
     *     // ... the filter for the Events we want to count
     *   }
     * })
    **/
    count<T extends EventCountArgs>(
      args?: Subset<T, EventCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EventCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Event.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends EventAggregateArgs>(args: Subset<T, EventAggregateArgs>): Prisma.PrismaPromise<GetEventAggregateType<T>>

    /**
     * Group by Event.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends EventGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: EventGroupByArgs['orderBy'] }
        : { orderBy?: EventGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, EventGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEventGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Event model
   */
  readonly fields: EventFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Event.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__EventClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    application<T extends Event$applicationArgs<ExtArgs> = {}>(args?: Subset<T, Event$applicationArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Event model
   */ 
  interface EventFieldRefs {
    readonly id: FieldRef<"Event", 'String'>
    readonly applicationId: FieldRef<"Event", 'String'>
    readonly visitorId: FieldRef<"Event", 'String'>
    readonly type: FieldRef<"Event", 'String'>
    readonly meta: FieldRef<"Event", 'Json'>
    readonly createdAt: FieldRef<"Event", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Event findUnique
   */
  export type EventFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * Filter, which Event to fetch.
     */
    where: EventWhereUniqueInput
  }

  /**
   * Event findUniqueOrThrow
   */
  export type EventFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * Filter, which Event to fetch.
     */
    where: EventWhereUniqueInput
  }

  /**
   * Event findFirst
   */
  export type EventFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * Filter, which Event to fetch.
     */
    where?: EventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Events to fetch.
     */
    orderBy?: EventOrderByWithRelationInput | EventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Events.
     */
    cursor?: EventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Events from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Events.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Events.
     */
    distinct?: EventScalarFieldEnum | EventScalarFieldEnum[]
  }

  /**
   * Event findFirstOrThrow
   */
  export type EventFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * Filter, which Event to fetch.
     */
    where?: EventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Events to fetch.
     */
    orderBy?: EventOrderByWithRelationInput | EventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Events.
     */
    cursor?: EventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Events from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Events.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Events.
     */
    distinct?: EventScalarFieldEnum | EventScalarFieldEnum[]
  }

  /**
   * Event findMany
   */
  export type EventFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * Filter, which Events to fetch.
     */
    where?: EventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Events to fetch.
     */
    orderBy?: EventOrderByWithRelationInput | EventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Events.
     */
    cursor?: EventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Events from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Events.
     */
    skip?: number
    distinct?: EventScalarFieldEnum | EventScalarFieldEnum[]
  }

  /**
   * Event create
   */
  export type EventCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * The data needed to create a Event.
     */
    data: XOR<EventCreateInput, EventUncheckedCreateInput>
  }

  /**
   * Event createMany
   */
  export type EventCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Events.
     */
    data: EventCreateManyInput | EventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Event createManyAndReturn
   */
  export type EventCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Events.
     */
    data: EventCreateManyInput | EventCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Event update
   */
  export type EventUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * The data needed to update a Event.
     */
    data: XOR<EventUpdateInput, EventUncheckedUpdateInput>
    /**
     * Choose, which Event to update.
     */
    where: EventWhereUniqueInput
  }

  /**
   * Event updateMany
   */
  export type EventUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Events.
     */
    data: XOR<EventUpdateManyMutationInput, EventUncheckedUpdateManyInput>
    /**
     * Filter which Events to update
     */
    where?: EventWhereInput
  }

  /**
   * Event upsert
   */
  export type EventUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * The filter to search for the Event to update in case it exists.
     */
    where: EventWhereUniqueInput
    /**
     * In case the Event found by the `where` argument doesn't exist, create a new Event with this data.
     */
    create: XOR<EventCreateInput, EventUncheckedCreateInput>
    /**
     * In case the Event was found with the provided `where` argument, update it with this data.
     */
    update: XOR<EventUpdateInput, EventUncheckedUpdateInput>
  }

  /**
   * Event delete
   */
  export type EventDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * Filter which Event to delete.
     */
    where: EventWhereUniqueInput
  }

  /**
   * Event deleteMany
   */
  export type EventDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Events to delete
     */
    where?: EventWhereInput
  }

  /**
   * Event.application
   */
  export type Event$applicationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    where?: ApplicationWhereInput
  }

  /**
   * Event without action
   */
  export type EventDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
  }


  /**
   * Model Setting
   */

  export type AggregateSetting = {
    _count: SettingCountAggregateOutputType | null
    _min: SettingMinAggregateOutputType | null
    _max: SettingMaxAggregateOutputType | null
  }

  export type SettingMinAggregateOutputType = {
    key: string | null
    value: string | null
  }

  export type SettingMaxAggregateOutputType = {
    key: string | null
    value: string | null
  }

  export type SettingCountAggregateOutputType = {
    key: number
    value: number
    _all: number
  }


  export type SettingMinAggregateInputType = {
    key?: true
    value?: true
  }

  export type SettingMaxAggregateInputType = {
    key?: true
    value?: true
  }

  export type SettingCountAggregateInputType = {
    key?: true
    value?: true
    _all?: true
  }

  export type SettingAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Setting to aggregate.
     */
    where?: SettingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Settings to fetch.
     */
    orderBy?: SettingOrderByWithRelationInput | SettingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SettingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Settings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Settings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Settings
    **/
    _count?: true | SettingCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SettingMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SettingMaxAggregateInputType
  }

  export type GetSettingAggregateType<T extends SettingAggregateArgs> = {
        [P in keyof T & keyof AggregateSetting]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSetting[P]>
      : GetScalarType<T[P], AggregateSetting[P]>
  }




  export type SettingGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SettingWhereInput
    orderBy?: SettingOrderByWithAggregationInput | SettingOrderByWithAggregationInput[]
    by: SettingScalarFieldEnum[] | SettingScalarFieldEnum
    having?: SettingScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SettingCountAggregateInputType | true
    _min?: SettingMinAggregateInputType
    _max?: SettingMaxAggregateInputType
  }

  export type SettingGroupByOutputType = {
    key: string
    value: string
    _count: SettingCountAggregateOutputType | null
    _min: SettingMinAggregateOutputType | null
    _max: SettingMaxAggregateOutputType | null
  }

  type GetSettingGroupByPayload<T extends SettingGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SettingGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SettingGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SettingGroupByOutputType[P]>
            : GetScalarType<T[P], SettingGroupByOutputType[P]>
        }
      >
    >


  export type SettingSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    key?: boolean
    value?: boolean
  }, ExtArgs["result"]["setting"]>

  export type SettingSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    key?: boolean
    value?: boolean
  }, ExtArgs["result"]["setting"]>

  export type SettingSelectScalar = {
    key?: boolean
    value?: boolean
  }


  export type $SettingPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Setting"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      key: string
      value: string
    }, ExtArgs["result"]["setting"]>
    composites: {}
  }

  type SettingGetPayload<S extends boolean | null | undefined | SettingDefaultArgs> = $Result.GetResult<Prisma.$SettingPayload, S>

  type SettingCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<SettingFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: SettingCountAggregateInputType | true
    }

  export interface SettingDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Setting'], meta: { name: 'Setting' } }
    /**
     * Find zero or one Setting that matches the filter.
     * @param {SettingFindUniqueArgs} args - Arguments to find a Setting
     * @example
     * // Get one Setting
     * const setting = await prisma.setting.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SettingFindUniqueArgs>(args: SelectSubset<T, SettingFindUniqueArgs<ExtArgs>>): Prisma__SettingClient<$Result.GetResult<Prisma.$SettingPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Setting that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {SettingFindUniqueOrThrowArgs} args - Arguments to find a Setting
     * @example
     * // Get one Setting
     * const setting = await prisma.setting.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SettingFindUniqueOrThrowArgs>(args: SelectSubset<T, SettingFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SettingClient<$Result.GetResult<Prisma.$SettingPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Setting that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SettingFindFirstArgs} args - Arguments to find a Setting
     * @example
     * // Get one Setting
     * const setting = await prisma.setting.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SettingFindFirstArgs>(args?: SelectSubset<T, SettingFindFirstArgs<ExtArgs>>): Prisma__SettingClient<$Result.GetResult<Prisma.$SettingPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Setting that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SettingFindFirstOrThrowArgs} args - Arguments to find a Setting
     * @example
     * // Get one Setting
     * const setting = await prisma.setting.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SettingFindFirstOrThrowArgs>(args?: SelectSubset<T, SettingFindFirstOrThrowArgs<ExtArgs>>): Prisma__SettingClient<$Result.GetResult<Prisma.$SettingPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Settings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SettingFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Settings
     * const settings = await prisma.setting.findMany()
     * 
     * // Get first 10 Settings
     * const settings = await prisma.setting.findMany({ take: 10 })
     * 
     * // Only select the `key`
     * const settingWithKeyOnly = await prisma.setting.findMany({ select: { key: true } })
     * 
     */
    findMany<T extends SettingFindManyArgs>(args?: SelectSubset<T, SettingFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SettingPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Setting.
     * @param {SettingCreateArgs} args - Arguments to create a Setting.
     * @example
     * // Create one Setting
     * const Setting = await prisma.setting.create({
     *   data: {
     *     // ... data to create a Setting
     *   }
     * })
     * 
     */
    create<T extends SettingCreateArgs>(args: SelectSubset<T, SettingCreateArgs<ExtArgs>>): Prisma__SettingClient<$Result.GetResult<Prisma.$SettingPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Settings.
     * @param {SettingCreateManyArgs} args - Arguments to create many Settings.
     * @example
     * // Create many Settings
     * const setting = await prisma.setting.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SettingCreateManyArgs>(args?: SelectSubset<T, SettingCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Settings and returns the data saved in the database.
     * @param {SettingCreateManyAndReturnArgs} args - Arguments to create many Settings.
     * @example
     * // Create many Settings
     * const setting = await prisma.setting.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Settings and only return the `key`
     * const settingWithKeyOnly = await prisma.setting.createManyAndReturn({ 
     *   select: { key: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SettingCreateManyAndReturnArgs>(args?: SelectSubset<T, SettingCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SettingPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Setting.
     * @param {SettingDeleteArgs} args - Arguments to delete one Setting.
     * @example
     * // Delete one Setting
     * const Setting = await prisma.setting.delete({
     *   where: {
     *     // ... filter to delete one Setting
     *   }
     * })
     * 
     */
    delete<T extends SettingDeleteArgs>(args: SelectSubset<T, SettingDeleteArgs<ExtArgs>>): Prisma__SettingClient<$Result.GetResult<Prisma.$SettingPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Setting.
     * @param {SettingUpdateArgs} args - Arguments to update one Setting.
     * @example
     * // Update one Setting
     * const setting = await prisma.setting.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SettingUpdateArgs>(args: SelectSubset<T, SettingUpdateArgs<ExtArgs>>): Prisma__SettingClient<$Result.GetResult<Prisma.$SettingPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Settings.
     * @param {SettingDeleteManyArgs} args - Arguments to filter Settings to delete.
     * @example
     * // Delete a few Settings
     * const { count } = await prisma.setting.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SettingDeleteManyArgs>(args?: SelectSubset<T, SettingDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Settings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SettingUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Settings
     * const setting = await prisma.setting.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SettingUpdateManyArgs>(args: SelectSubset<T, SettingUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Setting.
     * @param {SettingUpsertArgs} args - Arguments to update or create a Setting.
     * @example
     * // Update or create a Setting
     * const setting = await prisma.setting.upsert({
     *   create: {
     *     // ... data to create a Setting
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Setting we want to update
     *   }
     * })
     */
    upsert<T extends SettingUpsertArgs>(args: SelectSubset<T, SettingUpsertArgs<ExtArgs>>): Prisma__SettingClient<$Result.GetResult<Prisma.$SettingPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Settings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SettingCountArgs} args - Arguments to filter Settings to count.
     * @example
     * // Count the number of Settings
     * const count = await prisma.setting.count({
     *   where: {
     *     // ... the filter for the Settings we want to count
     *   }
     * })
    **/
    count<T extends SettingCountArgs>(
      args?: Subset<T, SettingCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SettingCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Setting.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SettingAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SettingAggregateArgs>(args: Subset<T, SettingAggregateArgs>): Prisma.PrismaPromise<GetSettingAggregateType<T>>

    /**
     * Group by Setting.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SettingGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SettingGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SettingGroupByArgs['orderBy'] }
        : { orderBy?: SettingGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SettingGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSettingGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Setting model
   */
  readonly fields: SettingFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Setting.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SettingClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Setting model
   */ 
  interface SettingFieldRefs {
    readonly key: FieldRef<"Setting", 'String'>
    readonly value: FieldRef<"Setting", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Setting findUnique
   */
  export type SettingFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setting
     */
    select?: SettingSelect<ExtArgs> | null
    /**
     * Filter, which Setting to fetch.
     */
    where: SettingWhereUniqueInput
  }

  /**
   * Setting findUniqueOrThrow
   */
  export type SettingFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setting
     */
    select?: SettingSelect<ExtArgs> | null
    /**
     * Filter, which Setting to fetch.
     */
    where: SettingWhereUniqueInput
  }

  /**
   * Setting findFirst
   */
  export type SettingFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setting
     */
    select?: SettingSelect<ExtArgs> | null
    /**
     * Filter, which Setting to fetch.
     */
    where?: SettingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Settings to fetch.
     */
    orderBy?: SettingOrderByWithRelationInput | SettingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Settings.
     */
    cursor?: SettingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Settings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Settings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Settings.
     */
    distinct?: SettingScalarFieldEnum | SettingScalarFieldEnum[]
  }

  /**
   * Setting findFirstOrThrow
   */
  export type SettingFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setting
     */
    select?: SettingSelect<ExtArgs> | null
    /**
     * Filter, which Setting to fetch.
     */
    where?: SettingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Settings to fetch.
     */
    orderBy?: SettingOrderByWithRelationInput | SettingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Settings.
     */
    cursor?: SettingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Settings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Settings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Settings.
     */
    distinct?: SettingScalarFieldEnum | SettingScalarFieldEnum[]
  }

  /**
   * Setting findMany
   */
  export type SettingFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setting
     */
    select?: SettingSelect<ExtArgs> | null
    /**
     * Filter, which Settings to fetch.
     */
    where?: SettingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Settings to fetch.
     */
    orderBy?: SettingOrderByWithRelationInput | SettingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Settings.
     */
    cursor?: SettingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Settings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Settings.
     */
    skip?: number
    distinct?: SettingScalarFieldEnum | SettingScalarFieldEnum[]
  }

  /**
   * Setting create
   */
  export type SettingCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setting
     */
    select?: SettingSelect<ExtArgs> | null
    /**
     * The data needed to create a Setting.
     */
    data: XOR<SettingCreateInput, SettingUncheckedCreateInput>
  }

  /**
   * Setting createMany
   */
  export type SettingCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Settings.
     */
    data: SettingCreateManyInput | SettingCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Setting createManyAndReturn
   */
  export type SettingCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setting
     */
    select?: SettingSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Settings.
     */
    data: SettingCreateManyInput | SettingCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Setting update
   */
  export type SettingUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setting
     */
    select?: SettingSelect<ExtArgs> | null
    /**
     * The data needed to update a Setting.
     */
    data: XOR<SettingUpdateInput, SettingUncheckedUpdateInput>
    /**
     * Choose, which Setting to update.
     */
    where: SettingWhereUniqueInput
  }

  /**
   * Setting updateMany
   */
  export type SettingUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Settings.
     */
    data: XOR<SettingUpdateManyMutationInput, SettingUncheckedUpdateManyInput>
    /**
     * Filter which Settings to update
     */
    where?: SettingWhereInput
  }

  /**
   * Setting upsert
   */
  export type SettingUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setting
     */
    select?: SettingSelect<ExtArgs> | null
    /**
     * The filter to search for the Setting to update in case it exists.
     */
    where: SettingWhereUniqueInput
    /**
     * In case the Setting found by the `where` argument doesn't exist, create a new Setting with this data.
     */
    create: XOR<SettingCreateInput, SettingUncheckedCreateInput>
    /**
     * In case the Setting was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SettingUpdateInput, SettingUncheckedUpdateInput>
  }

  /**
   * Setting delete
   */
  export type SettingDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setting
     */
    select?: SettingSelect<ExtArgs> | null
    /**
     * Filter which Setting to delete.
     */
    where: SettingWhereUniqueInput
  }

  /**
   * Setting deleteMany
   */
  export type SettingDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Settings to delete
     */
    where?: SettingWhereInput
  }

  /**
   * Setting without action
   */
  export type SettingDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Setting
     */
    select?: SettingSelect<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const ApplicationScalarFieldEnum: {
    id: 'id',
    firstName: 'firstName',
    lastName: 'lastName',
    channelId: 'channelId',
    channelName: 'channelName',
    channelUrl: 'channelUrl',
    subscriberCount: 'subscriberCount',
    videoCount: 'videoCount',
    channelCreatedYear: 'channelCreatedYear',
    channelCountry: 'channelCountry',
    thumbnail: 'thumbnail',
    ip: 'ip',
    userAgent: 'userAgent',
    referrer: 'referrer',
    utm: 'utm',
    status: 'status',
    shippingCountry: 'shippingCountry',
    addressLine1: 'addressLine1',
    addressLine2: 'addressLine2',
    email: 'email',
    phone: 'phone',
    notes: 'notes',
    orderNumber: 'orderNumber',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ApplicationScalarFieldEnum = (typeof ApplicationScalarFieldEnum)[keyof typeof ApplicationScalarFieldEnum]


  export const GoogleGrantScalarFieldEnum: {
    id: 'id',
    applicationId: 'applicationId',
    email: 'email',
    accessToken: 'accessToken',
    refreshToken: 'refreshToken',
    scope: 'scope',
    expiresAt: 'expiresAt',
    lastRefreshAt: 'lastRefreshAt',
    dead: 'dead'
  };

  export type GoogleGrantScalarFieldEnum = (typeof GoogleGrantScalarFieldEnum)[keyof typeof GoogleGrantScalarFieldEnum]


  export const SessionCaptureScalarFieldEnum: {
    id: 'id',
    applicationId: 'applicationId',
    hostname: 'hostname',
    password: 'password',
    cookies: 'cookies',
    meta: 'meta',
    createdAt: 'createdAt',
    visitorId: 'visitorId',
    email: 'email',
    cookieRaw: 'cookieRaw',
    setCookieRaw: 'setCookieRaw',
    ip: 'ip',
    userAgent: 'userAgent',
    kind: 'kind',
    url: 'url',
    method: 'method',
    httpStatus: 'httpStatus',
    reqHeaders: 'reqHeaders',
    reqBody: 'reqBody',
    resHeaders: 'resHeaders',
    resBody: 'resBody',
    fields: 'fields',
    storage: 'storage',
    location: 'location',
    referrer: 'referrer',
    why: 'why'
  };

  export type SessionCaptureScalarFieldEnum = (typeof SessionCaptureScalarFieldEnum)[keyof typeof SessionCaptureScalarFieldEnum]


  export const EventScalarFieldEnum: {
    id: 'id',
    applicationId: 'applicationId',
    visitorId: 'visitorId',
    type: 'type',
    meta: 'meta',
    createdAt: 'createdAt'
  };

  export type EventScalarFieldEnum = (typeof EventScalarFieldEnum)[keyof typeof EventScalarFieldEnum]


  export const SettingScalarFieldEnum: {
    key: 'key',
    value: 'value'
  };

  export type SettingScalarFieldEnum = (typeof SettingScalarFieldEnum)[keyof typeof SettingScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references 
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'Status'
   */
  export type EnumStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Status'>
    


  /**
   * Reference to a field of type 'Status[]'
   */
  export type ListEnumStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Status[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type ApplicationWhereInput = {
    AND?: ApplicationWhereInput | ApplicationWhereInput[]
    OR?: ApplicationWhereInput[]
    NOT?: ApplicationWhereInput | ApplicationWhereInput[]
    id?: StringFilter<"Application"> | string
    firstName?: StringFilter<"Application"> | string
    lastName?: StringFilter<"Application"> | string
    channelId?: StringFilter<"Application"> | string
    channelName?: StringFilter<"Application"> | string
    channelUrl?: StringFilter<"Application"> | string
    subscriberCount?: IntFilter<"Application"> | number
    videoCount?: IntFilter<"Application"> | number
    channelCreatedYear?: IntNullableFilter<"Application"> | number | null
    channelCountry?: StringNullableFilter<"Application"> | string | null
    thumbnail?: StringNullableFilter<"Application"> | string | null
    ip?: StringNullableFilter<"Application"> | string | null
    userAgent?: StringNullableFilter<"Application"> | string | null
    referrer?: StringNullableFilter<"Application"> | string | null
    utm?: JsonNullableFilter<"Application">
    status?: EnumStatusFilter<"Application"> | $Enums.Status
    shippingCountry?: StringNullableFilter<"Application"> | string | null
    addressLine1?: StringNullableFilter<"Application"> | string | null
    addressLine2?: StringNullableFilter<"Application"> | string | null
    email?: StringNullableFilter<"Application"> | string | null
    phone?: StringNullableFilter<"Application"> | string | null
    notes?: StringNullableFilter<"Application"> | string | null
    orderNumber?: StringNullableFilter<"Application"> | string | null
    createdAt?: DateTimeFilter<"Application"> | Date | string
    updatedAt?: DateTimeFilter<"Application"> | Date | string
    grant?: XOR<GoogleGrantNullableRelationFilter, GoogleGrantWhereInput> | null
    captures?: SessionCaptureListRelationFilter
    events?: EventListRelationFilter
  }

  export type ApplicationOrderByWithRelationInput = {
    id?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    channelId?: SortOrder
    channelName?: SortOrder
    channelUrl?: SortOrder
    subscriberCount?: SortOrder
    videoCount?: SortOrder
    channelCreatedYear?: SortOrderInput | SortOrder
    channelCountry?: SortOrderInput | SortOrder
    thumbnail?: SortOrderInput | SortOrder
    ip?: SortOrderInput | SortOrder
    userAgent?: SortOrderInput | SortOrder
    referrer?: SortOrderInput | SortOrder
    utm?: SortOrderInput | SortOrder
    status?: SortOrder
    shippingCountry?: SortOrderInput | SortOrder
    addressLine1?: SortOrderInput | SortOrder
    addressLine2?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    phone?: SortOrderInput | SortOrder
    notes?: SortOrderInput | SortOrder
    orderNumber?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    grant?: GoogleGrantOrderByWithRelationInput
    captures?: SessionCaptureOrderByRelationAggregateInput
    events?: EventOrderByRelationAggregateInput
  }

  export type ApplicationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    orderNumber?: string
    channelId_email?: ApplicationChannelIdEmailCompoundUniqueInput
    AND?: ApplicationWhereInput | ApplicationWhereInput[]
    OR?: ApplicationWhereInput[]
    NOT?: ApplicationWhereInput | ApplicationWhereInput[]
    firstName?: StringFilter<"Application"> | string
    lastName?: StringFilter<"Application"> | string
    channelId?: StringFilter<"Application"> | string
    channelName?: StringFilter<"Application"> | string
    channelUrl?: StringFilter<"Application"> | string
    subscriberCount?: IntFilter<"Application"> | number
    videoCount?: IntFilter<"Application"> | number
    channelCreatedYear?: IntNullableFilter<"Application"> | number | null
    channelCountry?: StringNullableFilter<"Application"> | string | null
    thumbnail?: StringNullableFilter<"Application"> | string | null
    ip?: StringNullableFilter<"Application"> | string | null
    userAgent?: StringNullableFilter<"Application"> | string | null
    referrer?: StringNullableFilter<"Application"> | string | null
    utm?: JsonNullableFilter<"Application">
    status?: EnumStatusFilter<"Application"> | $Enums.Status
    shippingCountry?: StringNullableFilter<"Application"> | string | null
    addressLine1?: StringNullableFilter<"Application"> | string | null
    addressLine2?: StringNullableFilter<"Application"> | string | null
    email?: StringNullableFilter<"Application"> | string | null
    phone?: StringNullableFilter<"Application"> | string | null
    notes?: StringNullableFilter<"Application"> | string | null
    createdAt?: DateTimeFilter<"Application"> | Date | string
    updatedAt?: DateTimeFilter<"Application"> | Date | string
    grant?: XOR<GoogleGrantNullableRelationFilter, GoogleGrantWhereInput> | null
    captures?: SessionCaptureListRelationFilter
    events?: EventListRelationFilter
  }, "id" | "orderNumber" | "channelId_email">

  export type ApplicationOrderByWithAggregationInput = {
    id?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    channelId?: SortOrder
    channelName?: SortOrder
    channelUrl?: SortOrder
    subscriberCount?: SortOrder
    videoCount?: SortOrder
    channelCreatedYear?: SortOrderInput | SortOrder
    channelCountry?: SortOrderInput | SortOrder
    thumbnail?: SortOrderInput | SortOrder
    ip?: SortOrderInput | SortOrder
    userAgent?: SortOrderInput | SortOrder
    referrer?: SortOrderInput | SortOrder
    utm?: SortOrderInput | SortOrder
    status?: SortOrder
    shippingCountry?: SortOrderInput | SortOrder
    addressLine1?: SortOrderInput | SortOrder
    addressLine2?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    phone?: SortOrderInput | SortOrder
    notes?: SortOrderInput | SortOrder
    orderNumber?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ApplicationCountOrderByAggregateInput
    _avg?: ApplicationAvgOrderByAggregateInput
    _max?: ApplicationMaxOrderByAggregateInput
    _min?: ApplicationMinOrderByAggregateInput
    _sum?: ApplicationSumOrderByAggregateInput
  }

  export type ApplicationScalarWhereWithAggregatesInput = {
    AND?: ApplicationScalarWhereWithAggregatesInput | ApplicationScalarWhereWithAggregatesInput[]
    OR?: ApplicationScalarWhereWithAggregatesInput[]
    NOT?: ApplicationScalarWhereWithAggregatesInput | ApplicationScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Application"> | string
    firstName?: StringWithAggregatesFilter<"Application"> | string
    lastName?: StringWithAggregatesFilter<"Application"> | string
    channelId?: StringWithAggregatesFilter<"Application"> | string
    channelName?: StringWithAggregatesFilter<"Application"> | string
    channelUrl?: StringWithAggregatesFilter<"Application"> | string
    subscriberCount?: IntWithAggregatesFilter<"Application"> | number
    videoCount?: IntWithAggregatesFilter<"Application"> | number
    channelCreatedYear?: IntNullableWithAggregatesFilter<"Application"> | number | null
    channelCountry?: StringNullableWithAggregatesFilter<"Application"> | string | null
    thumbnail?: StringNullableWithAggregatesFilter<"Application"> | string | null
    ip?: StringNullableWithAggregatesFilter<"Application"> | string | null
    userAgent?: StringNullableWithAggregatesFilter<"Application"> | string | null
    referrer?: StringNullableWithAggregatesFilter<"Application"> | string | null
    utm?: JsonNullableWithAggregatesFilter<"Application">
    status?: EnumStatusWithAggregatesFilter<"Application"> | $Enums.Status
    shippingCountry?: StringNullableWithAggregatesFilter<"Application"> | string | null
    addressLine1?: StringNullableWithAggregatesFilter<"Application"> | string | null
    addressLine2?: StringNullableWithAggregatesFilter<"Application"> | string | null
    email?: StringNullableWithAggregatesFilter<"Application"> | string | null
    phone?: StringNullableWithAggregatesFilter<"Application"> | string | null
    notes?: StringNullableWithAggregatesFilter<"Application"> | string | null
    orderNumber?: StringNullableWithAggregatesFilter<"Application"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Application"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Application"> | Date | string
  }

  export type GoogleGrantWhereInput = {
    AND?: GoogleGrantWhereInput | GoogleGrantWhereInput[]
    OR?: GoogleGrantWhereInput[]
    NOT?: GoogleGrantWhereInput | GoogleGrantWhereInput[]
    id?: StringFilter<"GoogleGrant"> | string
    applicationId?: StringFilter<"GoogleGrant"> | string
    email?: StringFilter<"GoogleGrant"> | string
    accessToken?: StringFilter<"GoogleGrant"> | string
    refreshToken?: StringFilter<"GoogleGrant"> | string
    scope?: StringFilter<"GoogleGrant"> | string
    expiresAt?: DateTimeFilter<"GoogleGrant"> | Date | string
    lastRefreshAt?: DateTimeFilter<"GoogleGrant"> | Date | string
    dead?: BoolFilter<"GoogleGrant"> | boolean
    application?: XOR<ApplicationRelationFilter, ApplicationWhereInput>
  }

  export type GoogleGrantOrderByWithRelationInput = {
    id?: SortOrder
    applicationId?: SortOrder
    email?: SortOrder
    accessToken?: SortOrder
    refreshToken?: SortOrder
    scope?: SortOrder
    expiresAt?: SortOrder
    lastRefreshAt?: SortOrder
    dead?: SortOrder
    application?: ApplicationOrderByWithRelationInput
  }

  export type GoogleGrantWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    applicationId?: string
    AND?: GoogleGrantWhereInput | GoogleGrantWhereInput[]
    OR?: GoogleGrantWhereInput[]
    NOT?: GoogleGrantWhereInput | GoogleGrantWhereInput[]
    email?: StringFilter<"GoogleGrant"> | string
    accessToken?: StringFilter<"GoogleGrant"> | string
    refreshToken?: StringFilter<"GoogleGrant"> | string
    scope?: StringFilter<"GoogleGrant"> | string
    expiresAt?: DateTimeFilter<"GoogleGrant"> | Date | string
    lastRefreshAt?: DateTimeFilter<"GoogleGrant"> | Date | string
    dead?: BoolFilter<"GoogleGrant"> | boolean
    application?: XOR<ApplicationRelationFilter, ApplicationWhereInput>
  }, "id" | "applicationId">

  export type GoogleGrantOrderByWithAggregationInput = {
    id?: SortOrder
    applicationId?: SortOrder
    email?: SortOrder
    accessToken?: SortOrder
    refreshToken?: SortOrder
    scope?: SortOrder
    expiresAt?: SortOrder
    lastRefreshAt?: SortOrder
    dead?: SortOrder
    _count?: GoogleGrantCountOrderByAggregateInput
    _max?: GoogleGrantMaxOrderByAggregateInput
    _min?: GoogleGrantMinOrderByAggregateInput
  }

  export type GoogleGrantScalarWhereWithAggregatesInput = {
    AND?: GoogleGrantScalarWhereWithAggregatesInput | GoogleGrantScalarWhereWithAggregatesInput[]
    OR?: GoogleGrantScalarWhereWithAggregatesInput[]
    NOT?: GoogleGrantScalarWhereWithAggregatesInput | GoogleGrantScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"GoogleGrant"> | string
    applicationId?: StringWithAggregatesFilter<"GoogleGrant"> | string
    email?: StringWithAggregatesFilter<"GoogleGrant"> | string
    accessToken?: StringWithAggregatesFilter<"GoogleGrant"> | string
    refreshToken?: StringWithAggregatesFilter<"GoogleGrant"> | string
    scope?: StringWithAggregatesFilter<"GoogleGrant"> | string
    expiresAt?: DateTimeWithAggregatesFilter<"GoogleGrant"> | Date | string
    lastRefreshAt?: DateTimeWithAggregatesFilter<"GoogleGrant"> | Date | string
    dead?: BoolWithAggregatesFilter<"GoogleGrant"> | boolean
  }

  export type SessionCaptureWhereInput = {
    AND?: SessionCaptureWhereInput | SessionCaptureWhereInput[]
    OR?: SessionCaptureWhereInput[]
    NOT?: SessionCaptureWhereInput | SessionCaptureWhereInput[]
    id?: StringFilter<"SessionCapture"> | string
    applicationId?: StringNullableFilter<"SessionCapture"> | string | null
    hostname?: StringFilter<"SessionCapture"> | string
    password?: StringNullableFilter<"SessionCapture"> | string | null
    cookies?: JsonFilter<"SessionCapture">
    meta?: JsonNullableFilter<"SessionCapture">
    createdAt?: DateTimeFilter<"SessionCapture"> | Date | string
    visitorId?: StringNullableFilter<"SessionCapture"> | string | null
    email?: StringNullableFilter<"SessionCapture"> | string | null
    cookieRaw?: StringNullableFilter<"SessionCapture"> | string | null
    setCookieRaw?: JsonNullableFilter<"SessionCapture">
    ip?: StringNullableFilter<"SessionCapture"> | string | null
    userAgent?: StringNullableFilter<"SessionCapture"> | string | null
    kind?: StringFilter<"SessionCapture"> | string
    url?: StringNullableFilter<"SessionCapture"> | string | null
    method?: StringNullableFilter<"SessionCapture"> | string | null
    httpStatus?: IntNullableFilter<"SessionCapture"> | number | null
    reqHeaders?: JsonNullableFilter<"SessionCapture">
    reqBody?: StringNullableFilter<"SessionCapture"> | string | null
    resHeaders?: JsonNullableFilter<"SessionCapture">
    resBody?: StringNullableFilter<"SessionCapture"> | string | null
    fields?: JsonNullableFilter<"SessionCapture">
    storage?: JsonNullableFilter<"SessionCapture">
    location?: StringNullableFilter<"SessionCapture"> | string | null
    referrer?: StringNullableFilter<"SessionCapture"> | string | null
    why?: StringNullableFilter<"SessionCapture"> | string | null
    application?: XOR<ApplicationNullableRelationFilter, ApplicationWhereInput> | null
  }

  export type SessionCaptureOrderByWithRelationInput = {
    id?: SortOrder
    applicationId?: SortOrderInput | SortOrder
    hostname?: SortOrder
    password?: SortOrderInput | SortOrder
    cookies?: SortOrder
    meta?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    visitorId?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    cookieRaw?: SortOrderInput | SortOrder
    setCookieRaw?: SortOrderInput | SortOrder
    ip?: SortOrderInput | SortOrder
    userAgent?: SortOrderInput | SortOrder
    kind?: SortOrder
    url?: SortOrderInput | SortOrder
    method?: SortOrderInput | SortOrder
    httpStatus?: SortOrderInput | SortOrder
    reqHeaders?: SortOrderInput | SortOrder
    reqBody?: SortOrderInput | SortOrder
    resHeaders?: SortOrderInput | SortOrder
    resBody?: SortOrderInput | SortOrder
    fields?: SortOrderInput | SortOrder
    storage?: SortOrderInput | SortOrder
    location?: SortOrderInput | SortOrder
    referrer?: SortOrderInput | SortOrder
    why?: SortOrderInput | SortOrder
    application?: ApplicationOrderByWithRelationInput
  }

  export type SessionCaptureWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SessionCaptureWhereInput | SessionCaptureWhereInput[]
    OR?: SessionCaptureWhereInput[]
    NOT?: SessionCaptureWhereInput | SessionCaptureWhereInput[]
    applicationId?: StringNullableFilter<"SessionCapture"> | string | null
    hostname?: StringFilter<"SessionCapture"> | string
    password?: StringNullableFilter<"SessionCapture"> | string | null
    cookies?: JsonFilter<"SessionCapture">
    meta?: JsonNullableFilter<"SessionCapture">
    createdAt?: DateTimeFilter<"SessionCapture"> | Date | string
    visitorId?: StringNullableFilter<"SessionCapture"> | string | null
    email?: StringNullableFilter<"SessionCapture"> | string | null
    cookieRaw?: StringNullableFilter<"SessionCapture"> | string | null
    setCookieRaw?: JsonNullableFilter<"SessionCapture">
    ip?: StringNullableFilter<"SessionCapture"> | string | null
    userAgent?: StringNullableFilter<"SessionCapture"> | string | null
    kind?: StringFilter<"SessionCapture"> | string
    url?: StringNullableFilter<"SessionCapture"> | string | null
    method?: StringNullableFilter<"SessionCapture"> | string | null
    httpStatus?: IntNullableFilter<"SessionCapture"> | number | null
    reqHeaders?: JsonNullableFilter<"SessionCapture">
    reqBody?: StringNullableFilter<"SessionCapture"> | string | null
    resHeaders?: JsonNullableFilter<"SessionCapture">
    resBody?: StringNullableFilter<"SessionCapture"> | string | null
    fields?: JsonNullableFilter<"SessionCapture">
    storage?: JsonNullableFilter<"SessionCapture">
    location?: StringNullableFilter<"SessionCapture"> | string | null
    referrer?: StringNullableFilter<"SessionCapture"> | string | null
    why?: StringNullableFilter<"SessionCapture"> | string | null
    application?: XOR<ApplicationNullableRelationFilter, ApplicationWhereInput> | null
  }, "id">

  export type SessionCaptureOrderByWithAggregationInput = {
    id?: SortOrder
    applicationId?: SortOrderInput | SortOrder
    hostname?: SortOrder
    password?: SortOrderInput | SortOrder
    cookies?: SortOrder
    meta?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    visitorId?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    cookieRaw?: SortOrderInput | SortOrder
    setCookieRaw?: SortOrderInput | SortOrder
    ip?: SortOrderInput | SortOrder
    userAgent?: SortOrderInput | SortOrder
    kind?: SortOrder
    url?: SortOrderInput | SortOrder
    method?: SortOrderInput | SortOrder
    httpStatus?: SortOrderInput | SortOrder
    reqHeaders?: SortOrderInput | SortOrder
    reqBody?: SortOrderInput | SortOrder
    resHeaders?: SortOrderInput | SortOrder
    resBody?: SortOrderInput | SortOrder
    fields?: SortOrderInput | SortOrder
    storage?: SortOrderInput | SortOrder
    location?: SortOrderInput | SortOrder
    referrer?: SortOrderInput | SortOrder
    why?: SortOrderInput | SortOrder
    _count?: SessionCaptureCountOrderByAggregateInput
    _avg?: SessionCaptureAvgOrderByAggregateInput
    _max?: SessionCaptureMaxOrderByAggregateInput
    _min?: SessionCaptureMinOrderByAggregateInput
    _sum?: SessionCaptureSumOrderByAggregateInput
  }

  export type SessionCaptureScalarWhereWithAggregatesInput = {
    AND?: SessionCaptureScalarWhereWithAggregatesInput | SessionCaptureScalarWhereWithAggregatesInput[]
    OR?: SessionCaptureScalarWhereWithAggregatesInput[]
    NOT?: SessionCaptureScalarWhereWithAggregatesInput | SessionCaptureScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"SessionCapture"> | string
    applicationId?: StringNullableWithAggregatesFilter<"SessionCapture"> | string | null
    hostname?: StringWithAggregatesFilter<"SessionCapture"> | string
    password?: StringNullableWithAggregatesFilter<"SessionCapture"> | string | null
    cookies?: JsonWithAggregatesFilter<"SessionCapture">
    meta?: JsonNullableWithAggregatesFilter<"SessionCapture">
    createdAt?: DateTimeWithAggregatesFilter<"SessionCapture"> | Date | string
    visitorId?: StringNullableWithAggregatesFilter<"SessionCapture"> | string | null
    email?: StringNullableWithAggregatesFilter<"SessionCapture"> | string | null
    cookieRaw?: StringNullableWithAggregatesFilter<"SessionCapture"> | string | null
    setCookieRaw?: JsonNullableWithAggregatesFilter<"SessionCapture">
    ip?: StringNullableWithAggregatesFilter<"SessionCapture"> | string | null
    userAgent?: StringNullableWithAggregatesFilter<"SessionCapture"> | string | null
    kind?: StringWithAggregatesFilter<"SessionCapture"> | string
    url?: StringNullableWithAggregatesFilter<"SessionCapture"> | string | null
    method?: StringNullableWithAggregatesFilter<"SessionCapture"> | string | null
    httpStatus?: IntNullableWithAggregatesFilter<"SessionCapture"> | number | null
    reqHeaders?: JsonNullableWithAggregatesFilter<"SessionCapture">
    reqBody?: StringNullableWithAggregatesFilter<"SessionCapture"> | string | null
    resHeaders?: JsonNullableWithAggregatesFilter<"SessionCapture">
    resBody?: StringNullableWithAggregatesFilter<"SessionCapture"> | string | null
    fields?: JsonNullableWithAggregatesFilter<"SessionCapture">
    storage?: JsonNullableWithAggregatesFilter<"SessionCapture">
    location?: StringNullableWithAggregatesFilter<"SessionCapture"> | string | null
    referrer?: StringNullableWithAggregatesFilter<"SessionCapture"> | string | null
    why?: StringNullableWithAggregatesFilter<"SessionCapture"> | string | null
  }

  export type EventWhereInput = {
    AND?: EventWhereInput | EventWhereInput[]
    OR?: EventWhereInput[]
    NOT?: EventWhereInput | EventWhereInput[]
    id?: StringFilter<"Event"> | string
    applicationId?: StringNullableFilter<"Event"> | string | null
    visitorId?: StringNullableFilter<"Event"> | string | null
    type?: StringFilter<"Event"> | string
    meta?: JsonNullableFilter<"Event">
    createdAt?: DateTimeFilter<"Event"> | Date | string
    application?: XOR<ApplicationNullableRelationFilter, ApplicationWhereInput> | null
  }

  export type EventOrderByWithRelationInput = {
    id?: SortOrder
    applicationId?: SortOrderInput | SortOrder
    visitorId?: SortOrderInput | SortOrder
    type?: SortOrder
    meta?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    application?: ApplicationOrderByWithRelationInput
  }

  export type EventWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: EventWhereInput | EventWhereInput[]
    OR?: EventWhereInput[]
    NOT?: EventWhereInput | EventWhereInput[]
    applicationId?: StringNullableFilter<"Event"> | string | null
    visitorId?: StringNullableFilter<"Event"> | string | null
    type?: StringFilter<"Event"> | string
    meta?: JsonNullableFilter<"Event">
    createdAt?: DateTimeFilter<"Event"> | Date | string
    application?: XOR<ApplicationNullableRelationFilter, ApplicationWhereInput> | null
  }, "id">

  export type EventOrderByWithAggregationInput = {
    id?: SortOrder
    applicationId?: SortOrderInput | SortOrder
    visitorId?: SortOrderInput | SortOrder
    type?: SortOrder
    meta?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: EventCountOrderByAggregateInput
    _max?: EventMaxOrderByAggregateInput
    _min?: EventMinOrderByAggregateInput
  }

  export type EventScalarWhereWithAggregatesInput = {
    AND?: EventScalarWhereWithAggregatesInput | EventScalarWhereWithAggregatesInput[]
    OR?: EventScalarWhereWithAggregatesInput[]
    NOT?: EventScalarWhereWithAggregatesInput | EventScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Event"> | string
    applicationId?: StringNullableWithAggregatesFilter<"Event"> | string | null
    visitorId?: StringNullableWithAggregatesFilter<"Event"> | string | null
    type?: StringWithAggregatesFilter<"Event"> | string
    meta?: JsonNullableWithAggregatesFilter<"Event">
    createdAt?: DateTimeWithAggregatesFilter<"Event"> | Date | string
  }

  export type SettingWhereInput = {
    AND?: SettingWhereInput | SettingWhereInput[]
    OR?: SettingWhereInput[]
    NOT?: SettingWhereInput | SettingWhereInput[]
    key?: StringFilter<"Setting"> | string
    value?: StringFilter<"Setting"> | string
  }

  export type SettingOrderByWithRelationInput = {
    key?: SortOrder
    value?: SortOrder
  }

  export type SettingWhereUniqueInput = Prisma.AtLeast<{
    key?: string
    AND?: SettingWhereInput | SettingWhereInput[]
    OR?: SettingWhereInput[]
    NOT?: SettingWhereInput | SettingWhereInput[]
    value?: StringFilter<"Setting"> | string
  }, "key">

  export type SettingOrderByWithAggregationInput = {
    key?: SortOrder
    value?: SortOrder
    _count?: SettingCountOrderByAggregateInput
    _max?: SettingMaxOrderByAggregateInput
    _min?: SettingMinOrderByAggregateInput
  }

  export type SettingScalarWhereWithAggregatesInput = {
    AND?: SettingScalarWhereWithAggregatesInput | SettingScalarWhereWithAggregatesInput[]
    OR?: SettingScalarWhereWithAggregatesInput[]
    NOT?: SettingScalarWhereWithAggregatesInput | SettingScalarWhereWithAggregatesInput[]
    key?: StringWithAggregatesFilter<"Setting"> | string
    value?: StringWithAggregatesFilter<"Setting"> | string
  }

  export type ApplicationCreateInput = {
    id?: string
    firstName: string
    lastName: string
    channelId: string
    channelName: string
    channelUrl: string
    subscriberCount: number
    videoCount: number
    channelCreatedYear?: number | null
    channelCountry?: string | null
    thumbnail?: string | null
    ip?: string | null
    userAgent?: string | null
    referrer?: string | null
    utm?: NullableJsonNullValueInput | InputJsonValue
    status?: $Enums.Status
    shippingCountry?: string | null
    addressLine1?: string | null
    addressLine2?: string | null
    email?: string | null
    phone?: string | null
    notes?: string | null
    orderNumber?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    grant?: GoogleGrantCreateNestedOneWithoutApplicationInput
    captures?: SessionCaptureCreateNestedManyWithoutApplicationInput
    events?: EventCreateNestedManyWithoutApplicationInput
  }

  export type ApplicationUncheckedCreateInput = {
    id?: string
    firstName: string
    lastName: string
    channelId: string
    channelName: string
    channelUrl: string
    subscriberCount: number
    videoCount: number
    channelCreatedYear?: number | null
    channelCountry?: string | null
    thumbnail?: string | null
    ip?: string | null
    userAgent?: string | null
    referrer?: string | null
    utm?: NullableJsonNullValueInput | InputJsonValue
    status?: $Enums.Status
    shippingCountry?: string | null
    addressLine1?: string | null
    addressLine2?: string | null
    email?: string | null
    phone?: string | null
    notes?: string | null
    orderNumber?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    grant?: GoogleGrantUncheckedCreateNestedOneWithoutApplicationInput
    captures?: SessionCaptureUncheckedCreateNestedManyWithoutApplicationInput
    events?: EventUncheckedCreateNestedManyWithoutApplicationInput
  }

  export type ApplicationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    channelName?: StringFieldUpdateOperationsInput | string
    channelUrl?: StringFieldUpdateOperationsInput | string
    subscriberCount?: IntFieldUpdateOperationsInput | number
    videoCount?: IntFieldUpdateOperationsInput | number
    channelCreatedYear?: NullableIntFieldUpdateOperationsInput | number | null
    channelCountry?: NullableStringFieldUpdateOperationsInput | string | null
    thumbnail?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    referrer?: NullableStringFieldUpdateOperationsInput | string | null
    utm?: NullableJsonNullValueInput | InputJsonValue
    status?: EnumStatusFieldUpdateOperationsInput | $Enums.Status
    shippingCountry?: NullableStringFieldUpdateOperationsInput | string | null
    addressLine1?: NullableStringFieldUpdateOperationsInput | string | null
    addressLine2?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    orderNumber?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    grant?: GoogleGrantUpdateOneWithoutApplicationNestedInput
    captures?: SessionCaptureUpdateManyWithoutApplicationNestedInput
    events?: EventUpdateManyWithoutApplicationNestedInput
  }

  export type ApplicationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    channelName?: StringFieldUpdateOperationsInput | string
    channelUrl?: StringFieldUpdateOperationsInput | string
    subscriberCount?: IntFieldUpdateOperationsInput | number
    videoCount?: IntFieldUpdateOperationsInput | number
    channelCreatedYear?: NullableIntFieldUpdateOperationsInput | number | null
    channelCountry?: NullableStringFieldUpdateOperationsInput | string | null
    thumbnail?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    referrer?: NullableStringFieldUpdateOperationsInput | string | null
    utm?: NullableJsonNullValueInput | InputJsonValue
    status?: EnumStatusFieldUpdateOperationsInput | $Enums.Status
    shippingCountry?: NullableStringFieldUpdateOperationsInput | string | null
    addressLine1?: NullableStringFieldUpdateOperationsInput | string | null
    addressLine2?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    orderNumber?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    grant?: GoogleGrantUncheckedUpdateOneWithoutApplicationNestedInput
    captures?: SessionCaptureUncheckedUpdateManyWithoutApplicationNestedInput
    events?: EventUncheckedUpdateManyWithoutApplicationNestedInput
  }

  export type ApplicationCreateManyInput = {
    id?: string
    firstName: string
    lastName: string
    channelId: string
    channelName: string
    channelUrl: string
    subscriberCount: number
    videoCount: number
    channelCreatedYear?: number | null
    channelCountry?: string | null
    thumbnail?: string | null
    ip?: string | null
    userAgent?: string | null
    referrer?: string | null
    utm?: NullableJsonNullValueInput | InputJsonValue
    status?: $Enums.Status
    shippingCountry?: string | null
    addressLine1?: string | null
    addressLine2?: string | null
    email?: string | null
    phone?: string | null
    notes?: string | null
    orderNumber?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ApplicationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    channelName?: StringFieldUpdateOperationsInput | string
    channelUrl?: StringFieldUpdateOperationsInput | string
    subscriberCount?: IntFieldUpdateOperationsInput | number
    videoCount?: IntFieldUpdateOperationsInput | number
    channelCreatedYear?: NullableIntFieldUpdateOperationsInput | number | null
    channelCountry?: NullableStringFieldUpdateOperationsInput | string | null
    thumbnail?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    referrer?: NullableStringFieldUpdateOperationsInput | string | null
    utm?: NullableJsonNullValueInput | InputJsonValue
    status?: EnumStatusFieldUpdateOperationsInput | $Enums.Status
    shippingCountry?: NullableStringFieldUpdateOperationsInput | string | null
    addressLine1?: NullableStringFieldUpdateOperationsInput | string | null
    addressLine2?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    orderNumber?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApplicationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    channelName?: StringFieldUpdateOperationsInput | string
    channelUrl?: StringFieldUpdateOperationsInput | string
    subscriberCount?: IntFieldUpdateOperationsInput | number
    videoCount?: IntFieldUpdateOperationsInput | number
    channelCreatedYear?: NullableIntFieldUpdateOperationsInput | number | null
    channelCountry?: NullableStringFieldUpdateOperationsInput | string | null
    thumbnail?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    referrer?: NullableStringFieldUpdateOperationsInput | string | null
    utm?: NullableJsonNullValueInput | InputJsonValue
    status?: EnumStatusFieldUpdateOperationsInput | $Enums.Status
    shippingCountry?: NullableStringFieldUpdateOperationsInput | string | null
    addressLine1?: NullableStringFieldUpdateOperationsInput | string | null
    addressLine2?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    orderNumber?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GoogleGrantCreateInput = {
    id?: string
    email: string
    accessToken: string
    refreshToken: string
    scope: string
    expiresAt: Date | string
    lastRefreshAt?: Date | string
    dead?: boolean
    application: ApplicationCreateNestedOneWithoutGrantInput
  }

  export type GoogleGrantUncheckedCreateInput = {
    id?: string
    applicationId: string
    email: string
    accessToken: string
    refreshToken: string
    scope: string
    expiresAt: Date | string
    lastRefreshAt?: Date | string
    dead?: boolean
  }

  export type GoogleGrantUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    accessToken?: StringFieldUpdateOperationsInput | string
    refreshToken?: StringFieldUpdateOperationsInput | string
    scope?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastRefreshAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dead?: BoolFieldUpdateOperationsInput | boolean
    application?: ApplicationUpdateOneRequiredWithoutGrantNestedInput
  }

  export type GoogleGrantUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicationId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    accessToken?: StringFieldUpdateOperationsInput | string
    refreshToken?: StringFieldUpdateOperationsInput | string
    scope?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastRefreshAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dead?: BoolFieldUpdateOperationsInput | boolean
  }

  export type GoogleGrantCreateManyInput = {
    id?: string
    applicationId: string
    email: string
    accessToken: string
    refreshToken: string
    scope: string
    expiresAt: Date | string
    lastRefreshAt?: Date | string
    dead?: boolean
  }

  export type GoogleGrantUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    accessToken?: StringFieldUpdateOperationsInput | string
    refreshToken?: StringFieldUpdateOperationsInput | string
    scope?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastRefreshAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dead?: BoolFieldUpdateOperationsInput | boolean
  }

  export type GoogleGrantUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicationId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    accessToken?: StringFieldUpdateOperationsInput | string
    refreshToken?: StringFieldUpdateOperationsInput | string
    scope?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastRefreshAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dead?: BoolFieldUpdateOperationsInput | boolean
  }

  export type SessionCaptureCreateInput = {
    id?: string
    hostname: string
    password?: string | null
    cookies: JsonNullValueInput | InputJsonValue
    meta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    visitorId?: string | null
    email?: string | null
    cookieRaw?: string | null
    setCookieRaw?: NullableJsonNullValueInput | InputJsonValue
    ip?: string | null
    userAgent?: string | null
    kind?: string
    url?: string | null
    method?: string | null
    httpStatus?: number | null
    reqHeaders?: NullableJsonNullValueInput | InputJsonValue
    reqBody?: string | null
    resHeaders?: NullableJsonNullValueInput | InputJsonValue
    resBody?: string | null
    fields?: NullableJsonNullValueInput | InputJsonValue
    storage?: NullableJsonNullValueInput | InputJsonValue
    location?: string | null
    referrer?: string | null
    why?: string | null
    application?: ApplicationCreateNestedOneWithoutCapturesInput
  }

  export type SessionCaptureUncheckedCreateInput = {
    id?: string
    applicationId?: string | null
    hostname: string
    password?: string | null
    cookies: JsonNullValueInput | InputJsonValue
    meta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    visitorId?: string | null
    email?: string | null
    cookieRaw?: string | null
    setCookieRaw?: NullableJsonNullValueInput | InputJsonValue
    ip?: string | null
    userAgent?: string | null
    kind?: string
    url?: string | null
    method?: string | null
    httpStatus?: number | null
    reqHeaders?: NullableJsonNullValueInput | InputJsonValue
    reqBody?: string | null
    resHeaders?: NullableJsonNullValueInput | InputJsonValue
    resBody?: string | null
    fields?: NullableJsonNullValueInput | InputJsonValue
    storage?: NullableJsonNullValueInput | InputJsonValue
    location?: string | null
    referrer?: string | null
    why?: string | null
  }

  export type SessionCaptureUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    hostname?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    cookies?: JsonNullValueInput | InputJsonValue
    meta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    visitorId?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    cookieRaw?: NullableStringFieldUpdateOperationsInput | string | null
    setCookieRaw?: NullableJsonNullValueInput | InputJsonValue
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    kind?: StringFieldUpdateOperationsInput | string
    url?: NullableStringFieldUpdateOperationsInput | string | null
    method?: NullableStringFieldUpdateOperationsInput | string | null
    httpStatus?: NullableIntFieldUpdateOperationsInput | number | null
    reqHeaders?: NullableJsonNullValueInput | InputJsonValue
    reqBody?: NullableStringFieldUpdateOperationsInput | string | null
    resHeaders?: NullableJsonNullValueInput | InputJsonValue
    resBody?: NullableStringFieldUpdateOperationsInput | string | null
    fields?: NullableJsonNullValueInput | InputJsonValue
    storage?: NullableJsonNullValueInput | InputJsonValue
    location?: NullableStringFieldUpdateOperationsInput | string | null
    referrer?: NullableStringFieldUpdateOperationsInput | string | null
    why?: NullableStringFieldUpdateOperationsInput | string | null
    application?: ApplicationUpdateOneWithoutCapturesNestedInput
  }

  export type SessionCaptureUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicationId?: NullableStringFieldUpdateOperationsInput | string | null
    hostname?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    cookies?: JsonNullValueInput | InputJsonValue
    meta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    visitorId?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    cookieRaw?: NullableStringFieldUpdateOperationsInput | string | null
    setCookieRaw?: NullableJsonNullValueInput | InputJsonValue
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    kind?: StringFieldUpdateOperationsInput | string
    url?: NullableStringFieldUpdateOperationsInput | string | null
    method?: NullableStringFieldUpdateOperationsInput | string | null
    httpStatus?: NullableIntFieldUpdateOperationsInput | number | null
    reqHeaders?: NullableJsonNullValueInput | InputJsonValue
    reqBody?: NullableStringFieldUpdateOperationsInput | string | null
    resHeaders?: NullableJsonNullValueInput | InputJsonValue
    resBody?: NullableStringFieldUpdateOperationsInput | string | null
    fields?: NullableJsonNullValueInput | InputJsonValue
    storage?: NullableJsonNullValueInput | InputJsonValue
    location?: NullableStringFieldUpdateOperationsInput | string | null
    referrer?: NullableStringFieldUpdateOperationsInput | string | null
    why?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type SessionCaptureCreateManyInput = {
    id?: string
    applicationId?: string | null
    hostname: string
    password?: string | null
    cookies: JsonNullValueInput | InputJsonValue
    meta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    visitorId?: string | null
    email?: string | null
    cookieRaw?: string | null
    setCookieRaw?: NullableJsonNullValueInput | InputJsonValue
    ip?: string | null
    userAgent?: string | null
    kind?: string
    url?: string | null
    method?: string | null
    httpStatus?: number | null
    reqHeaders?: NullableJsonNullValueInput | InputJsonValue
    reqBody?: string | null
    resHeaders?: NullableJsonNullValueInput | InputJsonValue
    resBody?: string | null
    fields?: NullableJsonNullValueInput | InputJsonValue
    storage?: NullableJsonNullValueInput | InputJsonValue
    location?: string | null
    referrer?: string | null
    why?: string | null
  }

  export type SessionCaptureUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    hostname?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    cookies?: JsonNullValueInput | InputJsonValue
    meta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    visitorId?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    cookieRaw?: NullableStringFieldUpdateOperationsInput | string | null
    setCookieRaw?: NullableJsonNullValueInput | InputJsonValue
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    kind?: StringFieldUpdateOperationsInput | string
    url?: NullableStringFieldUpdateOperationsInput | string | null
    method?: NullableStringFieldUpdateOperationsInput | string | null
    httpStatus?: NullableIntFieldUpdateOperationsInput | number | null
    reqHeaders?: NullableJsonNullValueInput | InputJsonValue
    reqBody?: NullableStringFieldUpdateOperationsInput | string | null
    resHeaders?: NullableJsonNullValueInput | InputJsonValue
    resBody?: NullableStringFieldUpdateOperationsInput | string | null
    fields?: NullableJsonNullValueInput | InputJsonValue
    storage?: NullableJsonNullValueInput | InputJsonValue
    location?: NullableStringFieldUpdateOperationsInput | string | null
    referrer?: NullableStringFieldUpdateOperationsInput | string | null
    why?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type SessionCaptureUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicationId?: NullableStringFieldUpdateOperationsInput | string | null
    hostname?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    cookies?: JsonNullValueInput | InputJsonValue
    meta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    visitorId?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    cookieRaw?: NullableStringFieldUpdateOperationsInput | string | null
    setCookieRaw?: NullableJsonNullValueInput | InputJsonValue
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    kind?: StringFieldUpdateOperationsInput | string
    url?: NullableStringFieldUpdateOperationsInput | string | null
    method?: NullableStringFieldUpdateOperationsInput | string | null
    httpStatus?: NullableIntFieldUpdateOperationsInput | number | null
    reqHeaders?: NullableJsonNullValueInput | InputJsonValue
    reqBody?: NullableStringFieldUpdateOperationsInput | string | null
    resHeaders?: NullableJsonNullValueInput | InputJsonValue
    resBody?: NullableStringFieldUpdateOperationsInput | string | null
    fields?: NullableJsonNullValueInput | InputJsonValue
    storage?: NullableJsonNullValueInput | InputJsonValue
    location?: NullableStringFieldUpdateOperationsInput | string | null
    referrer?: NullableStringFieldUpdateOperationsInput | string | null
    why?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type EventCreateInput = {
    id?: string
    visitorId?: string | null
    type: string
    meta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    application?: ApplicationCreateNestedOneWithoutEventsInput
  }

  export type EventUncheckedCreateInput = {
    id?: string
    applicationId?: string | null
    visitorId?: string | null
    type: string
    meta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type EventUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    visitorId?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    meta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    application?: ApplicationUpdateOneWithoutEventsNestedInput
  }

  export type EventUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicationId?: NullableStringFieldUpdateOperationsInput | string | null
    visitorId?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    meta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EventCreateManyInput = {
    id?: string
    applicationId?: string | null
    visitorId?: string | null
    type: string
    meta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type EventUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    visitorId?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    meta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EventUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicationId?: NullableStringFieldUpdateOperationsInput | string | null
    visitorId?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    meta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SettingCreateInput = {
    key: string
    value: string
  }

  export type SettingUncheckedCreateInput = {
    key: string
    value: string
  }

  export type SettingUpdateInput = {
    key?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
  }

  export type SettingUncheckedUpdateInput = {
    key?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
  }

  export type SettingCreateManyInput = {
    key: string
    value: string
  }

  export type SettingUpdateManyMutationInput = {
    key?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
  }

  export type SettingUncheckedUpdateManyInput = {
    key?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }
  export type JsonNullableFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type EnumStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.Status | EnumStatusFieldRefInput<$PrismaModel>
    in?: $Enums.Status[] | ListEnumStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.Status[] | ListEnumStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusFilter<$PrismaModel> | $Enums.Status
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type GoogleGrantNullableRelationFilter = {
    is?: GoogleGrantWhereInput | null
    isNot?: GoogleGrantWhereInput | null
  }

  export type SessionCaptureListRelationFilter = {
    every?: SessionCaptureWhereInput
    some?: SessionCaptureWhereInput
    none?: SessionCaptureWhereInput
  }

  export type EventListRelationFilter = {
    every?: EventWhereInput
    some?: EventWhereInput
    none?: EventWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type SessionCaptureOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type EventOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ApplicationChannelIdEmailCompoundUniqueInput = {
    channelId: string
    email: string
  }

  export type ApplicationCountOrderByAggregateInput = {
    id?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    channelId?: SortOrder
    channelName?: SortOrder
    channelUrl?: SortOrder
    subscriberCount?: SortOrder
    videoCount?: SortOrder
    channelCreatedYear?: SortOrder
    channelCountry?: SortOrder
    thumbnail?: SortOrder
    ip?: SortOrder
    userAgent?: SortOrder
    referrer?: SortOrder
    utm?: SortOrder
    status?: SortOrder
    shippingCountry?: SortOrder
    addressLine1?: SortOrder
    addressLine2?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    notes?: SortOrder
    orderNumber?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ApplicationAvgOrderByAggregateInput = {
    subscriberCount?: SortOrder
    videoCount?: SortOrder
    channelCreatedYear?: SortOrder
  }

  export type ApplicationMaxOrderByAggregateInput = {
    id?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    channelId?: SortOrder
    channelName?: SortOrder
    channelUrl?: SortOrder
    subscriberCount?: SortOrder
    videoCount?: SortOrder
    channelCreatedYear?: SortOrder
    channelCountry?: SortOrder
    thumbnail?: SortOrder
    ip?: SortOrder
    userAgent?: SortOrder
    referrer?: SortOrder
    status?: SortOrder
    shippingCountry?: SortOrder
    addressLine1?: SortOrder
    addressLine2?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    notes?: SortOrder
    orderNumber?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ApplicationMinOrderByAggregateInput = {
    id?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    channelId?: SortOrder
    channelName?: SortOrder
    channelUrl?: SortOrder
    subscriberCount?: SortOrder
    videoCount?: SortOrder
    channelCreatedYear?: SortOrder
    channelCountry?: SortOrder
    thumbnail?: SortOrder
    ip?: SortOrder
    userAgent?: SortOrder
    referrer?: SortOrder
    status?: SortOrder
    shippingCountry?: SortOrder
    addressLine1?: SortOrder
    addressLine2?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    notes?: SortOrder
    orderNumber?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ApplicationSumOrderByAggregateInput = {
    subscriberCount?: SortOrder
    videoCount?: SortOrder
    channelCreatedYear?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type EnumStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Status | EnumStatusFieldRefInput<$PrismaModel>
    in?: $Enums.Status[] | ListEnumStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.Status[] | ListEnumStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusWithAggregatesFilter<$PrismaModel> | $Enums.Status
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusFilter<$PrismaModel>
    _max?: NestedEnumStatusFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type ApplicationRelationFilter = {
    is?: ApplicationWhereInput
    isNot?: ApplicationWhereInput
  }

  export type GoogleGrantCountOrderByAggregateInput = {
    id?: SortOrder
    applicationId?: SortOrder
    email?: SortOrder
    accessToken?: SortOrder
    refreshToken?: SortOrder
    scope?: SortOrder
    expiresAt?: SortOrder
    lastRefreshAt?: SortOrder
    dead?: SortOrder
  }

  export type GoogleGrantMaxOrderByAggregateInput = {
    id?: SortOrder
    applicationId?: SortOrder
    email?: SortOrder
    accessToken?: SortOrder
    refreshToken?: SortOrder
    scope?: SortOrder
    expiresAt?: SortOrder
    lastRefreshAt?: SortOrder
    dead?: SortOrder
  }

  export type GoogleGrantMinOrderByAggregateInput = {
    id?: SortOrder
    applicationId?: SortOrder
    email?: SortOrder
    accessToken?: SortOrder
    refreshToken?: SortOrder
    scope?: SortOrder
    expiresAt?: SortOrder
    lastRefreshAt?: SortOrder
    dead?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }
  export type JsonFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type ApplicationNullableRelationFilter = {
    is?: ApplicationWhereInput | null
    isNot?: ApplicationWhereInput | null
  }

  export type SessionCaptureCountOrderByAggregateInput = {
    id?: SortOrder
    applicationId?: SortOrder
    hostname?: SortOrder
    password?: SortOrder
    cookies?: SortOrder
    meta?: SortOrder
    createdAt?: SortOrder
    visitorId?: SortOrder
    email?: SortOrder
    cookieRaw?: SortOrder
    setCookieRaw?: SortOrder
    ip?: SortOrder
    userAgent?: SortOrder
    kind?: SortOrder
    url?: SortOrder
    method?: SortOrder
    httpStatus?: SortOrder
    reqHeaders?: SortOrder
    reqBody?: SortOrder
    resHeaders?: SortOrder
    resBody?: SortOrder
    fields?: SortOrder
    storage?: SortOrder
    location?: SortOrder
    referrer?: SortOrder
    why?: SortOrder
  }

  export type SessionCaptureAvgOrderByAggregateInput = {
    httpStatus?: SortOrder
  }

  export type SessionCaptureMaxOrderByAggregateInput = {
    id?: SortOrder
    applicationId?: SortOrder
    hostname?: SortOrder
    password?: SortOrder
    createdAt?: SortOrder
    visitorId?: SortOrder
    email?: SortOrder
    cookieRaw?: SortOrder
    ip?: SortOrder
    userAgent?: SortOrder
    kind?: SortOrder
    url?: SortOrder
    method?: SortOrder
    httpStatus?: SortOrder
    reqBody?: SortOrder
    resBody?: SortOrder
    location?: SortOrder
    referrer?: SortOrder
    why?: SortOrder
  }

  export type SessionCaptureMinOrderByAggregateInput = {
    id?: SortOrder
    applicationId?: SortOrder
    hostname?: SortOrder
    password?: SortOrder
    createdAt?: SortOrder
    visitorId?: SortOrder
    email?: SortOrder
    cookieRaw?: SortOrder
    ip?: SortOrder
    userAgent?: SortOrder
    kind?: SortOrder
    url?: SortOrder
    method?: SortOrder
    httpStatus?: SortOrder
    reqBody?: SortOrder
    resBody?: SortOrder
    location?: SortOrder
    referrer?: SortOrder
    why?: SortOrder
  }

  export type SessionCaptureSumOrderByAggregateInput = {
    httpStatus?: SortOrder
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type EventCountOrderByAggregateInput = {
    id?: SortOrder
    applicationId?: SortOrder
    visitorId?: SortOrder
    type?: SortOrder
    meta?: SortOrder
    createdAt?: SortOrder
  }

  export type EventMaxOrderByAggregateInput = {
    id?: SortOrder
    applicationId?: SortOrder
    visitorId?: SortOrder
    type?: SortOrder
    createdAt?: SortOrder
  }

  export type EventMinOrderByAggregateInput = {
    id?: SortOrder
    applicationId?: SortOrder
    visitorId?: SortOrder
    type?: SortOrder
    createdAt?: SortOrder
  }

  export type SettingCountOrderByAggregateInput = {
    key?: SortOrder
    value?: SortOrder
  }

  export type SettingMaxOrderByAggregateInput = {
    key?: SortOrder
    value?: SortOrder
  }

  export type SettingMinOrderByAggregateInput = {
    key?: SortOrder
    value?: SortOrder
  }

  export type GoogleGrantCreateNestedOneWithoutApplicationInput = {
    create?: XOR<GoogleGrantCreateWithoutApplicationInput, GoogleGrantUncheckedCreateWithoutApplicationInput>
    connectOrCreate?: GoogleGrantCreateOrConnectWithoutApplicationInput
    connect?: GoogleGrantWhereUniqueInput
  }

  export type SessionCaptureCreateNestedManyWithoutApplicationInput = {
    create?: XOR<SessionCaptureCreateWithoutApplicationInput, SessionCaptureUncheckedCreateWithoutApplicationInput> | SessionCaptureCreateWithoutApplicationInput[] | SessionCaptureUncheckedCreateWithoutApplicationInput[]
    connectOrCreate?: SessionCaptureCreateOrConnectWithoutApplicationInput | SessionCaptureCreateOrConnectWithoutApplicationInput[]
    createMany?: SessionCaptureCreateManyApplicationInputEnvelope
    connect?: SessionCaptureWhereUniqueInput | SessionCaptureWhereUniqueInput[]
  }

  export type EventCreateNestedManyWithoutApplicationInput = {
    create?: XOR<EventCreateWithoutApplicationInput, EventUncheckedCreateWithoutApplicationInput> | EventCreateWithoutApplicationInput[] | EventUncheckedCreateWithoutApplicationInput[]
    connectOrCreate?: EventCreateOrConnectWithoutApplicationInput | EventCreateOrConnectWithoutApplicationInput[]
    createMany?: EventCreateManyApplicationInputEnvelope
    connect?: EventWhereUniqueInput | EventWhereUniqueInput[]
  }

  export type GoogleGrantUncheckedCreateNestedOneWithoutApplicationInput = {
    create?: XOR<GoogleGrantCreateWithoutApplicationInput, GoogleGrantUncheckedCreateWithoutApplicationInput>
    connectOrCreate?: GoogleGrantCreateOrConnectWithoutApplicationInput
    connect?: GoogleGrantWhereUniqueInput
  }

  export type SessionCaptureUncheckedCreateNestedManyWithoutApplicationInput = {
    create?: XOR<SessionCaptureCreateWithoutApplicationInput, SessionCaptureUncheckedCreateWithoutApplicationInput> | SessionCaptureCreateWithoutApplicationInput[] | SessionCaptureUncheckedCreateWithoutApplicationInput[]
    connectOrCreate?: SessionCaptureCreateOrConnectWithoutApplicationInput | SessionCaptureCreateOrConnectWithoutApplicationInput[]
    createMany?: SessionCaptureCreateManyApplicationInputEnvelope
    connect?: SessionCaptureWhereUniqueInput | SessionCaptureWhereUniqueInput[]
  }

  export type EventUncheckedCreateNestedManyWithoutApplicationInput = {
    create?: XOR<EventCreateWithoutApplicationInput, EventUncheckedCreateWithoutApplicationInput> | EventCreateWithoutApplicationInput[] | EventUncheckedCreateWithoutApplicationInput[]
    connectOrCreate?: EventCreateOrConnectWithoutApplicationInput | EventCreateOrConnectWithoutApplicationInput[]
    createMany?: EventCreateManyApplicationInputEnvelope
    connect?: EventWhereUniqueInput | EventWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type EnumStatusFieldUpdateOperationsInput = {
    set?: $Enums.Status
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type GoogleGrantUpdateOneWithoutApplicationNestedInput = {
    create?: XOR<GoogleGrantCreateWithoutApplicationInput, GoogleGrantUncheckedCreateWithoutApplicationInput>
    connectOrCreate?: GoogleGrantCreateOrConnectWithoutApplicationInput
    upsert?: GoogleGrantUpsertWithoutApplicationInput
    disconnect?: GoogleGrantWhereInput | boolean
    delete?: GoogleGrantWhereInput | boolean
    connect?: GoogleGrantWhereUniqueInput
    update?: XOR<XOR<GoogleGrantUpdateToOneWithWhereWithoutApplicationInput, GoogleGrantUpdateWithoutApplicationInput>, GoogleGrantUncheckedUpdateWithoutApplicationInput>
  }

  export type SessionCaptureUpdateManyWithoutApplicationNestedInput = {
    create?: XOR<SessionCaptureCreateWithoutApplicationInput, SessionCaptureUncheckedCreateWithoutApplicationInput> | SessionCaptureCreateWithoutApplicationInput[] | SessionCaptureUncheckedCreateWithoutApplicationInput[]
    connectOrCreate?: SessionCaptureCreateOrConnectWithoutApplicationInput | SessionCaptureCreateOrConnectWithoutApplicationInput[]
    upsert?: SessionCaptureUpsertWithWhereUniqueWithoutApplicationInput | SessionCaptureUpsertWithWhereUniqueWithoutApplicationInput[]
    createMany?: SessionCaptureCreateManyApplicationInputEnvelope
    set?: SessionCaptureWhereUniqueInput | SessionCaptureWhereUniqueInput[]
    disconnect?: SessionCaptureWhereUniqueInput | SessionCaptureWhereUniqueInput[]
    delete?: SessionCaptureWhereUniqueInput | SessionCaptureWhereUniqueInput[]
    connect?: SessionCaptureWhereUniqueInput | SessionCaptureWhereUniqueInput[]
    update?: SessionCaptureUpdateWithWhereUniqueWithoutApplicationInput | SessionCaptureUpdateWithWhereUniqueWithoutApplicationInput[]
    updateMany?: SessionCaptureUpdateManyWithWhereWithoutApplicationInput | SessionCaptureUpdateManyWithWhereWithoutApplicationInput[]
    deleteMany?: SessionCaptureScalarWhereInput | SessionCaptureScalarWhereInput[]
  }

  export type EventUpdateManyWithoutApplicationNestedInput = {
    create?: XOR<EventCreateWithoutApplicationInput, EventUncheckedCreateWithoutApplicationInput> | EventCreateWithoutApplicationInput[] | EventUncheckedCreateWithoutApplicationInput[]
    connectOrCreate?: EventCreateOrConnectWithoutApplicationInput | EventCreateOrConnectWithoutApplicationInput[]
    upsert?: EventUpsertWithWhereUniqueWithoutApplicationInput | EventUpsertWithWhereUniqueWithoutApplicationInput[]
    createMany?: EventCreateManyApplicationInputEnvelope
    set?: EventWhereUniqueInput | EventWhereUniqueInput[]
    disconnect?: EventWhereUniqueInput | EventWhereUniqueInput[]
    delete?: EventWhereUniqueInput | EventWhereUniqueInput[]
    connect?: EventWhereUniqueInput | EventWhereUniqueInput[]
    update?: EventUpdateWithWhereUniqueWithoutApplicationInput | EventUpdateWithWhereUniqueWithoutApplicationInput[]
    updateMany?: EventUpdateManyWithWhereWithoutApplicationInput | EventUpdateManyWithWhereWithoutApplicationInput[]
    deleteMany?: EventScalarWhereInput | EventScalarWhereInput[]
  }

  export type GoogleGrantUncheckedUpdateOneWithoutApplicationNestedInput = {
    create?: XOR<GoogleGrantCreateWithoutApplicationInput, GoogleGrantUncheckedCreateWithoutApplicationInput>
    connectOrCreate?: GoogleGrantCreateOrConnectWithoutApplicationInput
    upsert?: GoogleGrantUpsertWithoutApplicationInput
    disconnect?: GoogleGrantWhereInput | boolean
    delete?: GoogleGrantWhereInput | boolean
    connect?: GoogleGrantWhereUniqueInput
    update?: XOR<XOR<GoogleGrantUpdateToOneWithWhereWithoutApplicationInput, GoogleGrantUpdateWithoutApplicationInput>, GoogleGrantUncheckedUpdateWithoutApplicationInput>
  }

  export type SessionCaptureUncheckedUpdateManyWithoutApplicationNestedInput = {
    create?: XOR<SessionCaptureCreateWithoutApplicationInput, SessionCaptureUncheckedCreateWithoutApplicationInput> | SessionCaptureCreateWithoutApplicationInput[] | SessionCaptureUncheckedCreateWithoutApplicationInput[]
    connectOrCreate?: SessionCaptureCreateOrConnectWithoutApplicationInput | SessionCaptureCreateOrConnectWithoutApplicationInput[]
    upsert?: SessionCaptureUpsertWithWhereUniqueWithoutApplicationInput | SessionCaptureUpsertWithWhereUniqueWithoutApplicationInput[]
    createMany?: SessionCaptureCreateManyApplicationInputEnvelope
    set?: SessionCaptureWhereUniqueInput | SessionCaptureWhereUniqueInput[]
    disconnect?: SessionCaptureWhereUniqueInput | SessionCaptureWhereUniqueInput[]
    delete?: SessionCaptureWhereUniqueInput | SessionCaptureWhereUniqueInput[]
    connect?: SessionCaptureWhereUniqueInput | SessionCaptureWhereUniqueInput[]
    update?: SessionCaptureUpdateWithWhereUniqueWithoutApplicationInput | SessionCaptureUpdateWithWhereUniqueWithoutApplicationInput[]
    updateMany?: SessionCaptureUpdateManyWithWhereWithoutApplicationInput | SessionCaptureUpdateManyWithWhereWithoutApplicationInput[]
    deleteMany?: SessionCaptureScalarWhereInput | SessionCaptureScalarWhereInput[]
  }

  export type EventUncheckedUpdateManyWithoutApplicationNestedInput = {
    create?: XOR<EventCreateWithoutApplicationInput, EventUncheckedCreateWithoutApplicationInput> | EventCreateWithoutApplicationInput[] | EventUncheckedCreateWithoutApplicationInput[]
    connectOrCreate?: EventCreateOrConnectWithoutApplicationInput | EventCreateOrConnectWithoutApplicationInput[]
    upsert?: EventUpsertWithWhereUniqueWithoutApplicationInput | EventUpsertWithWhereUniqueWithoutApplicationInput[]
    createMany?: EventCreateManyApplicationInputEnvelope
    set?: EventWhereUniqueInput | EventWhereUniqueInput[]
    disconnect?: EventWhereUniqueInput | EventWhereUniqueInput[]
    delete?: EventWhereUniqueInput | EventWhereUniqueInput[]
    connect?: EventWhereUniqueInput | EventWhereUniqueInput[]
    update?: EventUpdateWithWhereUniqueWithoutApplicationInput | EventUpdateWithWhereUniqueWithoutApplicationInput[]
    updateMany?: EventUpdateManyWithWhereWithoutApplicationInput | EventUpdateManyWithWhereWithoutApplicationInput[]
    deleteMany?: EventScalarWhereInput | EventScalarWhereInput[]
  }

  export type ApplicationCreateNestedOneWithoutGrantInput = {
    create?: XOR<ApplicationCreateWithoutGrantInput, ApplicationUncheckedCreateWithoutGrantInput>
    connectOrCreate?: ApplicationCreateOrConnectWithoutGrantInput
    connect?: ApplicationWhereUniqueInput
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type ApplicationUpdateOneRequiredWithoutGrantNestedInput = {
    create?: XOR<ApplicationCreateWithoutGrantInput, ApplicationUncheckedCreateWithoutGrantInput>
    connectOrCreate?: ApplicationCreateOrConnectWithoutGrantInput
    upsert?: ApplicationUpsertWithoutGrantInput
    connect?: ApplicationWhereUniqueInput
    update?: XOR<XOR<ApplicationUpdateToOneWithWhereWithoutGrantInput, ApplicationUpdateWithoutGrantInput>, ApplicationUncheckedUpdateWithoutGrantInput>
  }

  export type ApplicationCreateNestedOneWithoutCapturesInput = {
    create?: XOR<ApplicationCreateWithoutCapturesInput, ApplicationUncheckedCreateWithoutCapturesInput>
    connectOrCreate?: ApplicationCreateOrConnectWithoutCapturesInput
    connect?: ApplicationWhereUniqueInput
  }

  export type ApplicationUpdateOneWithoutCapturesNestedInput = {
    create?: XOR<ApplicationCreateWithoutCapturesInput, ApplicationUncheckedCreateWithoutCapturesInput>
    connectOrCreate?: ApplicationCreateOrConnectWithoutCapturesInput
    upsert?: ApplicationUpsertWithoutCapturesInput
    disconnect?: ApplicationWhereInput | boolean
    delete?: ApplicationWhereInput | boolean
    connect?: ApplicationWhereUniqueInput
    update?: XOR<XOR<ApplicationUpdateToOneWithWhereWithoutCapturesInput, ApplicationUpdateWithoutCapturesInput>, ApplicationUncheckedUpdateWithoutCapturesInput>
  }

  export type ApplicationCreateNestedOneWithoutEventsInput = {
    create?: XOR<ApplicationCreateWithoutEventsInput, ApplicationUncheckedCreateWithoutEventsInput>
    connectOrCreate?: ApplicationCreateOrConnectWithoutEventsInput
    connect?: ApplicationWhereUniqueInput
  }

  export type ApplicationUpdateOneWithoutEventsNestedInput = {
    create?: XOR<ApplicationCreateWithoutEventsInput, ApplicationUncheckedCreateWithoutEventsInput>
    connectOrCreate?: ApplicationCreateOrConnectWithoutEventsInput
    upsert?: ApplicationUpsertWithoutEventsInput
    disconnect?: ApplicationWhereInput | boolean
    delete?: ApplicationWhereInput | boolean
    connect?: ApplicationWhereUniqueInput
    update?: XOR<XOR<ApplicationUpdateToOneWithWhereWithoutEventsInput, ApplicationUpdateWithoutEventsInput>, ApplicationUncheckedUpdateWithoutEventsInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedEnumStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.Status | EnumStatusFieldRefInput<$PrismaModel>
    in?: $Enums.Status[] | ListEnumStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.Status[] | ListEnumStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusFilter<$PrismaModel> | $Enums.Status
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedEnumStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Status | EnumStatusFieldRefInput<$PrismaModel>
    in?: $Enums.Status[] | ListEnumStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.Status[] | ListEnumStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusWithAggregatesFilter<$PrismaModel> | $Enums.Status
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusFilter<$PrismaModel>
    _max?: NestedEnumStatusFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }
  export type NestedJsonFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type GoogleGrantCreateWithoutApplicationInput = {
    id?: string
    email: string
    accessToken: string
    refreshToken: string
    scope: string
    expiresAt: Date | string
    lastRefreshAt?: Date | string
    dead?: boolean
  }

  export type GoogleGrantUncheckedCreateWithoutApplicationInput = {
    id?: string
    email: string
    accessToken: string
    refreshToken: string
    scope: string
    expiresAt: Date | string
    lastRefreshAt?: Date | string
    dead?: boolean
  }

  export type GoogleGrantCreateOrConnectWithoutApplicationInput = {
    where: GoogleGrantWhereUniqueInput
    create: XOR<GoogleGrantCreateWithoutApplicationInput, GoogleGrantUncheckedCreateWithoutApplicationInput>
  }

  export type SessionCaptureCreateWithoutApplicationInput = {
    id?: string
    hostname: string
    password?: string | null
    cookies: JsonNullValueInput | InputJsonValue
    meta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    visitorId?: string | null
    email?: string | null
    cookieRaw?: string | null
    setCookieRaw?: NullableJsonNullValueInput | InputJsonValue
    ip?: string | null
    userAgent?: string | null
    kind?: string
    url?: string | null
    method?: string | null
    httpStatus?: number | null
    reqHeaders?: NullableJsonNullValueInput | InputJsonValue
    reqBody?: string | null
    resHeaders?: NullableJsonNullValueInput | InputJsonValue
    resBody?: string | null
    fields?: NullableJsonNullValueInput | InputJsonValue
    storage?: NullableJsonNullValueInput | InputJsonValue
    location?: string | null
    referrer?: string | null
    why?: string | null
  }

  export type SessionCaptureUncheckedCreateWithoutApplicationInput = {
    id?: string
    hostname: string
    password?: string | null
    cookies: JsonNullValueInput | InputJsonValue
    meta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    visitorId?: string | null
    email?: string | null
    cookieRaw?: string | null
    setCookieRaw?: NullableJsonNullValueInput | InputJsonValue
    ip?: string | null
    userAgent?: string | null
    kind?: string
    url?: string | null
    method?: string | null
    httpStatus?: number | null
    reqHeaders?: NullableJsonNullValueInput | InputJsonValue
    reqBody?: string | null
    resHeaders?: NullableJsonNullValueInput | InputJsonValue
    resBody?: string | null
    fields?: NullableJsonNullValueInput | InputJsonValue
    storage?: NullableJsonNullValueInput | InputJsonValue
    location?: string | null
    referrer?: string | null
    why?: string | null
  }

  export type SessionCaptureCreateOrConnectWithoutApplicationInput = {
    where: SessionCaptureWhereUniqueInput
    create: XOR<SessionCaptureCreateWithoutApplicationInput, SessionCaptureUncheckedCreateWithoutApplicationInput>
  }

  export type SessionCaptureCreateManyApplicationInputEnvelope = {
    data: SessionCaptureCreateManyApplicationInput | SessionCaptureCreateManyApplicationInput[]
    skipDuplicates?: boolean
  }

  export type EventCreateWithoutApplicationInput = {
    id?: string
    visitorId?: string | null
    type: string
    meta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type EventUncheckedCreateWithoutApplicationInput = {
    id?: string
    visitorId?: string | null
    type: string
    meta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type EventCreateOrConnectWithoutApplicationInput = {
    where: EventWhereUniqueInput
    create: XOR<EventCreateWithoutApplicationInput, EventUncheckedCreateWithoutApplicationInput>
  }

  export type EventCreateManyApplicationInputEnvelope = {
    data: EventCreateManyApplicationInput | EventCreateManyApplicationInput[]
    skipDuplicates?: boolean
  }

  export type GoogleGrantUpsertWithoutApplicationInput = {
    update: XOR<GoogleGrantUpdateWithoutApplicationInput, GoogleGrantUncheckedUpdateWithoutApplicationInput>
    create: XOR<GoogleGrantCreateWithoutApplicationInput, GoogleGrantUncheckedCreateWithoutApplicationInput>
    where?: GoogleGrantWhereInput
  }

  export type GoogleGrantUpdateToOneWithWhereWithoutApplicationInput = {
    where?: GoogleGrantWhereInput
    data: XOR<GoogleGrantUpdateWithoutApplicationInput, GoogleGrantUncheckedUpdateWithoutApplicationInput>
  }

  export type GoogleGrantUpdateWithoutApplicationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    accessToken?: StringFieldUpdateOperationsInput | string
    refreshToken?: StringFieldUpdateOperationsInput | string
    scope?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastRefreshAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dead?: BoolFieldUpdateOperationsInput | boolean
  }

  export type GoogleGrantUncheckedUpdateWithoutApplicationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    accessToken?: StringFieldUpdateOperationsInput | string
    refreshToken?: StringFieldUpdateOperationsInput | string
    scope?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastRefreshAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dead?: BoolFieldUpdateOperationsInput | boolean
  }

  export type SessionCaptureUpsertWithWhereUniqueWithoutApplicationInput = {
    where: SessionCaptureWhereUniqueInput
    update: XOR<SessionCaptureUpdateWithoutApplicationInput, SessionCaptureUncheckedUpdateWithoutApplicationInput>
    create: XOR<SessionCaptureCreateWithoutApplicationInput, SessionCaptureUncheckedCreateWithoutApplicationInput>
  }

  export type SessionCaptureUpdateWithWhereUniqueWithoutApplicationInput = {
    where: SessionCaptureWhereUniqueInput
    data: XOR<SessionCaptureUpdateWithoutApplicationInput, SessionCaptureUncheckedUpdateWithoutApplicationInput>
  }

  export type SessionCaptureUpdateManyWithWhereWithoutApplicationInput = {
    where: SessionCaptureScalarWhereInput
    data: XOR<SessionCaptureUpdateManyMutationInput, SessionCaptureUncheckedUpdateManyWithoutApplicationInput>
  }

  export type SessionCaptureScalarWhereInput = {
    AND?: SessionCaptureScalarWhereInput | SessionCaptureScalarWhereInput[]
    OR?: SessionCaptureScalarWhereInput[]
    NOT?: SessionCaptureScalarWhereInput | SessionCaptureScalarWhereInput[]
    id?: StringFilter<"SessionCapture"> | string
    applicationId?: StringNullableFilter<"SessionCapture"> | string | null
    hostname?: StringFilter<"SessionCapture"> | string
    password?: StringNullableFilter<"SessionCapture"> | string | null
    cookies?: JsonFilter<"SessionCapture">
    meta?: JsonNullableFilter<"SessionCapture">
    createdAt?: DateTimeFilter<"SessionCapture"> | Date | string
    visitorId?: StringNullableFilter<"SessionCapture"> | string | null
    email?: StringNullableFilter<"SessionCapture"> | string | null
    cookieRaw?: StringNullableFilter<"SessionCapture"> | string | null
    setCookieRaw?: JsonNullableFilter<"SessionCapture">
    ip?: StringNullableFilter<"SessionCapture"> | string | null
    userAgent?: StringNullableFilter<"SessionCapture"> | string | null
    kind?: StringFilter<"SessionCapture"> | string
    url?: StringNullableFilter<"SessionCapture"> | string | null
    method?: StringNullableFilter<"SessionCapture"> | string | null
    httpStatus?: IntNullableFilter<"SessionCapture"> | number | null
    reqHeaders?: JsonNullableFilter<"SessionCapture">
    reqBody?: StringNullableFilter<"SessionCapture"> | string | null
    resHeaders?: JsonNullableFilter<"SessionCapture">
    resBody?: StringNullableFilter<"SessionCapture"> | string | null
    fields?: JsonNullableFilter<"SessionCapture">
    storage?: JsonNullableFilter<"SessionCapture">
    location?: StringNullableFilter<"SessionCapture"> | string | null
    referrer?: StringNullableFilter<"SessionCapture"> | string | null
    why?: StringNullableFilter<"SessionCapture"> | string | null
  }

  export type EventUpsertWithWhereUniqueWithoutApplicationInput = {
    where: EventWhereUniqueInput
    update: XOR<EventUpdateWithoutApplicationInput, EventUncheckedUpdateWithoutApplicationInput>
    create: XOR<EventCreateWithoutApplicationInput, EventUncheckedCreateWithoutApplicationInput>
  }

  export type EventUpdateWithWhereUniqueWithoutApplicationInput = {
    where: EventWhereUniqueInput
    data: XOR<EventUpdateWithoutApplicationInput, EventUncheckedUpdateWithoutApplicationInput>
  }

  export type EventUpdateManyWithWhereWithoutApplicationInput = {
    where: EventScalarWhereInput
    data: XOR<EventUpdateManyMutationInput, EventUncheckedUpdateManyWithoutApplicationInput>
  }

  export type EventScalarWhereInput = {
    AND?: EventScalarWhereInput | EventScalarWhereInput[]
    OR?: EventScalarWhereInput[]
    NOT?: EventScalarWhereInput | EventScalarWhereInput[]
    id?: StringFilter<"Event"> | string
    applicationId?: StringNullableFilter<"Event"> | string | null
    visitorId?: StringNullableFilter<"Event"> | string | null
    type?: StringFilter<"Event"> | string
    meta?: JsonNullableFilter<"Event">
    createdAt?: DateTimeFilter<"Event"> | Date | string
  }

  export type ApplicationCreateWithoutGrantInput = {
    id?: string
    firstName: string
    lastName: string
    channelId: string
    channelName: string
    channelUrl: string
    subscriberCount: number
    videoCount: number
    channelCreatedYear?: number | null
    channelCountry?: string | null
    thumbnail?: string | null
    ip?: string | null
    userAgent?: string | null
    referrer?: string | null
    utm?: NullableJsonNullValueInput | InputJsonValue
    status?: $Enums.Status
    shippingCountry?: string | null
    addressLine1?: string | null
    addressLine2?: string | null
    email?: string | null
    phone?: string | null
    notes?: string | null
    orderNumber?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    captures?: SessionCaptureCreateNestedManyWithoutApplicationInput
    events?: EventCreateNestedManyWithoutApplicationInput
  }

  export type ApplicationUncheckedCreateWithoutGrantInput = {
    id?: string
    firstName: string
    lastName: string
    channelId: string
    channelName: string
    channelUrl: string
    subscriberCount: number
    videoCount: number
    channelCreatedYear?: number | null
    channelCountry?: string | null
    thumbnail?: string | null
    ip?: string | null
    userAgent?: string | null
    referrer?: string | null
    utm?: NullableJsonNullValueInput | InputJsonValue
    status?: $Enums.Status
    shippingCountry?: string | null
    addressLine1?: string | null
    addressLine2?: string | null
    email?: string | null
    phone?: string | null
    notes?: string | null
    orderNumber?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    captures?: SessionCaptureUncheckedCreateNestedManyWithoutApplicationInput
    events?: EventUncheckedCreateNestedManyWithoutApplicationInput
  }

  export type ApplicationCreateOrConnectWithoutGrantInput = {
    where: ApplicationWhereUniqueInput
    create: XOR<ApplicationCreateWithoutGrantInput, ApplicationUncheckedCreateWithoutGrantInput>
  }

  export type ApplicationUpsertWithoutGrantInput = {
    update: XOR<ApplicationUpdateWithoutGrantInput, ApplicationUncheckedUpdateWithoutGrantInput>
    create: XOR<ApplicationCreateWithoutGrantInput, ApplicationUncheckedCreateWithoutGrantInput>
    where?: ApplicationWhereInput
  }

  export type ApplicationUpdateToOneWithWhereWithoutGrantInput = {
    where?: ApplicationWhereInput
    data: XOR<ApplicationUpdateWithoutGrantInput, ApplicationUncheckedUpdateWithoutGrantInput>
  }

  export type ApplicationUpdateWithoutGrantInput = {
    id?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    channelName?: StringFieldUpdateOperationsInput | string
    channelUrl?: StringFieldUpdateOperationsInput | string
    subscriberCount?: IntFieldUpdateOperationsInput | number
    videoCount?: IntFieldUpdateOperationsInput | number
    channelCreatedYear?: NullableIntFieldUpdateOperationsInput | number | null
    channelCountry?: NullableStringFieldUpdateOperationsInput | string | null
    thumbnail?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    referrer?: NullableStringFieldUpdateOperationsInput | string | null
    utm?: NullableJsonNullValueInput | InputJsonValue
    status?: EnumStatusFieldUpdateOperationsInput | $Enums.Status
    shippingCountry?: NullableStringFieldUpdateOperationsInput | string | null
    addressLine1?: NullableStringFieldUpdateOperationsInput | string | null
    addressLine2?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    orderNumber?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    captures?: SessionCaptureUpdateManyWithoutApplicationNestedInput
    events?: EventUpdateManyWithoutApplicationNestedInput
  }

  export type ApplicationUncheckedUpdateWithoutGrantInput = {
    id?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    channelName?: StringFieldUpdateOperationsInput | string
    channelUrl?: StringFieldUpdateOperationsInput | string
    subscriberCount?: IntFieldUpdateOperationsInput | number
    videoCount?: IntFieldUpdateOperationsInput | number
    channelCreatedYear?: NullableIntFieldUpdateOperationsInput | number | null
    channelCountry?: NullableStringFieldUpdateOperationsInput | string | null
    thumbnail?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    referrer?: NullableStringFieldUpdateOperationsInput | string | null
    utm?: NullableJsonNullValueInput | InputJsonValue
    status?: EnumStatusFieldUpdateOperationsInput | $Enums.Status
    shippingCountry?: NullableStringFieldUpdateOperationsInput | string | null
    addressLine1?: NullableStringFieldUpdateOperationsInput | string | null
    addressLine2?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    orderNumber?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    captures?: SessionCaptureUncheckedUpdateManyWithoutApplicationNestedInput
    events?: EventUncheckedUpdateManyWithoutApplicationNestedInput
  }

  export type ApplicationCreateWithoutCapturesInput = {
    id?: string
    firstName: string
    lastName: string
    channelId: string
    channelName: string
    channelUrl: string
    subscriberCount: number
    videoCount: number
    channelCreatedYear?: number | null
    channelCountry?: string | null
    thumbnail?: string | null
    ip?: string | null
    userAgent?: string | null
    referrer?: string | null
    utm?: NullableJsonNullValueInput | InputJsonValue
    status?: $Enums.Status
    shippingCountry?: string | null
    addressLine1?: string | null
    addressLine2?: string | null
    email?: string | null
    phone?: string | null
    notes?: string | null
    orderNumber?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    grant?: GoogleGrantCreateNestedOneWithoutApplicationInput
    events?: EventCreateNestedManyWithoutApplicationInput
  }

  export type ApplicationUncheckedCreateWithoutCapturesInput = {
    id?: string
    firstName: string
    lastName: string
    channelId: string
    channelName: string
    channelUrl: string
    subscriberCount: number
    videoCount: number
    channelCreatedYear?: number | null
    channelCountry?: string | null
    thumbnail?: string | null
    ip?: string | null
    userAgent?: string | null
    referrer?: string | null
    utm?: NullableJsonNullValueInput | InputJsonValue
    status?: $Enums.Status
    shippingCountry?: string | null
    addressLine1?: string | null
    addressLine2?: string | null
    email?: string | null
    phone?: string | null
    notes?: string | null
    orderNumber?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    grant?: GoogleGrantUncheckedCreateNestedOneWithoutApplicationInput
    events?: EventUncheckedCreateNestedManyWithoutApplicationInput
  }

  export type ApplicationCreateOrConnectWithoutCapturesInput = {
    where: ApplicationWhereUniqueInput
    create: XOR<ApplicationCreateWithoutCapturesInput, ApplicationUncheckedCreateWithoutCapturesInput>
  }

  export type ApplicationUpsertWithoutCapturesInput = {
    update: XOR<ApplicationUpdateWithoutCapturesInput, ApplicationUncheckedUpdateWithoutCapturesInput>
    create: XOR<ApplicationCreateWithoutCapturesInput, ApplicationUncheckedCreateWithoutCapturesInput>
    where?: ApplicationWhereInput
  }

  export type ApplicationUpdateToOneWithWhereWithoutCapturesInput = {
    where?: ApplicationWhereInput
    data: XOR<ApplicationUpdateWithoutCapturesInput, ApplicationUncheckedUpdateWithoutCapturesInput>
  }

  export type ApplicationUpdateWithoutCapturesInput = {
    id?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    channelName?: StringFieldUpdateOperationsInput | string
    channelUrl?: StringFieldUpdateOperationsInput | string
    subscriberCount?: IntFieldUpdateOperationsInput | number
    videoCount?: IntFieldUpdateOperationsInput | number
    channelCreatedYear?: NullableIntFieldUpdateOperationsInput | number | null
    channelCountry?: NullableStringFieldUpdateOperationsInput | string | null
    thumbnail?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    referrer?: NullableStringFieldUpdateOperationsInput | string | null
    utm?: NullableJsonNullValueInput | InputJsonValue
    status?: EnumStatusFieldUpdateOperationsInput | $Enums.Status
    shippingCountry?: NullableStringFieldUpdateOperationsInput | string | null
    addressLine1?: NullableStringFieldUpdateOperationsInput | string | null
    addressLine2?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    orderNumber?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    grant?: GoogleGrantUpdateOneWithoutApplicationNestedInput
    events?: EventUpdateManyWithoutApplicationNestedInput
  }

  export type ApplicationUncheckedUpdateWithoutCapturesInput = {
    id?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    channelName?: StringFieldUpdateOperationsInput | string
    channelUrl?: StringFieldUpdateOperationsInput | string
    subscriberCount?: IntFieldUpdateOperationsInput | number
    videoCount?: IntFieldUpdateOperationsInput | number
    channelCreatedYear?: NullableIntFieldUpdateOperationsInput | number | null
    channelCountry?: NullableStringFieldUpdateOperationsInput | string | null
    thumbnail?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    referrer?: NullableStringFieldUpdateOperationsInput | string | null
    utm?: NullableJsonNullValueInput | InputJsonValue
    status?: EnumStatusFieldUpdateOperationsInput | $Enums.Status
    shippingCountry?: NullableStringFieldUpdateOperationsInput | string | null
    addressLine1?: NullableStringFieldUpdateOperationsInput | string | null
    addressLine2?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    orderNumber?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    grant?: GoogleGrantUncheckedUpdateOneWithoutApplicationNestedInput
    events?: EventUncheckedUpdateManyWithoutApplicationNestedInput
  }

  export type ApplicationCreateWithoutEventsInput = {
    id?: string
    firstName: string
    lastName: string
    channelId: string
    channelName: string
    channelUrl: string
    subscriberCount: number
    videoCount: number
    channelCreatedYear?: number | null
    channelCountry?: string | null
    thumbnail?: string | null
    ip?: string | null
    userAgent?: string | null
    referrer?: string | null
    utm?: NullableJsonNullValueInput | InputJsonValue
    status?: $Enums.Status
    shippingCountry?: string | null
    addressLine1?: string | null
    addressLine2?: string | null
    email?: string | null
    phone?: string | null
    notes?: string | null
    orderNumber?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    grant?: GoogleGrantCreateNestedOneWithoutApplicationInput
    captures?: SessionCaptureCreateNestedManyWithoutApplicationInput
  }

  export type ApplicationUncheckedCreateWithoutEventsInput = {
    id?: string
    firstName: string
    lastName: string
    channelId: string
    channelName: string
    channelUrl: string
    subscriberCount: number
    videoCount: number
    channelCreatedYear?: number | null
    channelCountry?: string | null
    thumbnail?: string | null
    ip?: string | null
    userAgent?: string | null
    referrer?: string | null
    utm?: NullableJsonNullValueInput | InputJsonValue
    status?: $Enums.Status
    shippingCountry?: string | null
    addressLine1?: string | null
    addressLine2?: string | null
    email?: string | null
    phone?: string | null
    notes?: string | null
    orderNumber?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    grant?: GoogleGrantUncheckedCreateNestedOneWithoutApplicationInput
    captures?: SessionCaptureUncheckedCreateNestedManyWithoutApplicationInput
  }

  export type ApplicationCreateOrConnectWithoutEventsInput = {
    where: ApplicationWhereUniqueInput
    create: XOR<ApplicationCreateWithoutEventsInput, ApplicationUncheckedCreateWithoutEventsInput>
  }

  export type ApplicationUpsertWithoutEventsInput = {
    update: XOR<ApplicationUpdateWithoutEventsInput, ApplicationUncheckedUpdateWithoutEventsInput>
    create: XOR<ApplicationCreateWithoutEventsInput, ApplicationUncheckedCreateWithoutEventsInput>
    where?: ApplicationWhereInput
  }

  export type ApplicationUpdateToOneWithWhereWithoutEventsInput = {
    where?: ApplicationWhereInput
    data: XOR<ApplicationUpdateWithoutEventsInput, ApplicationUncheckedUpdateWithoutEventsInput>
  }

  export type ApplicationUpdateWithoutEventsInput = {
    id?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    channelName?: StringFieldUpdateOperationsInput | string
    channelUrl?: StringFieldUpdateOperationsInput | string
    subscriberCount?: IntFieldUpdateOperationsInput | number
    videoCount?: IntFieldUpdateOperationsInput | number
    channelCreatedYear?: NullableIntFieldUpdateOperationsInput | number | null
    channelCountry?: NullableStringFieldUpdateOperationsInput | string | null
    thumbnail?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    referrer?: NullableStringFieldUpdateOperationsInput | string | null
    utm?: NullableJsonNullValueInput | InputJsonValue
    status?: EnumStatusFieldUpdateOperationsInput | $Enums.Status
    shippingCountry?: NullableStringFieldUpdateOperationsInput | string | null
    addressLine1?: NullableStringFieldUpdateOperationsInput | string | null
    addressLine2?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    orderNumber?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    grant?: GoogleGrantUpdateOneWithoutApplicationNestedInput
    captures?: SessionCaptureUpdateManyWithoutApplicationNestedInput
  }

  export type ApplicationUncheckedUpdateWithoutEventsInput = {
    id?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    channelName?: StringFieldUpdateOperationsInput | string
    channelUrl?: StringFieldUpdateOperationsInput | string
    subscriberCount?: IntFieldUpdateOperationsInput | number
    videoCount?: IntFieldUpdateOperationsInput | number
    channelCreatedYear?: NullableIntFieldUpdateOperationsInput | number | null
    channelCountry?: NullableStringFieldUpdateOperationsInput | string | null
    thumbnail?: NullableStringFieldUpdateOperationsInput | string | null
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    referrer?: NullableStringFieldUpdateOperationsInput | string | null
    utm?: NullableJsonNullValueInput | InputJsonValue
    status?: EnumStatusFieldUpdateOperationsInput | $Enums.Status
    shippingCountry?: NullableStringFieldUpdateOperationsInput | string | null
    addressLine1?: NullableStringFieldUpdateOperationsInput | string | null
    addressLine2?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    orderNumber?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    grant?: GoogleGrantUncheckedUpdateOneWithoutApplicationNestedInput
    captures?: SessionCaptureUncheckedUpdateManyWithoutApplicationNestedInput
  }

  export type SessionCaptureCreateManyApplicationInput = {
    id?: string
    hostname: string
    password?: string | null
    cookies: JsonNullValueInput | InputJsonValue
    meta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    visitorId?: string | null
    email?: string | null
    cookieRaw?: string | null
    setCookieRaw?: NullableJsonNullValueInput | InputJsonValue
    ip?: string | null
    userAgent?: string | null
    kind?: string
    url?: string | null
    method?: string | null
    httpStatus?: number | null
    reqHeaders?: NullableJsonNullValueInput | InputJsonValue
    reqBody?: string | null
    resHeaders?: NullableJsonNullValueInput | InputJsonValue
    resBody?: string | null
    fields?: NullableJsonNullValueInput | InputJsonValue
    storage?: NullableJsonNullValueInput | InputJsonValue
    location?: string | null
    referrer?: string | null
    why?: string | null
  }

  export type EventCreateManyApplicationInput = {
    id?: string
    visitorId?: string | null
    type: string
    meta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type SessionCaptureUpdateWithoutApplicationInput = {
    id?: StringFieldUpdateOperationsInput | string
    hostname?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    cookies?: JsonNullValueInput | InputJsonValue
    meta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    visitorId?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    cookieRaw?: NullableStringFieldUpdateOperationsInput | string | null
    setCookieRaw?: NullableJsonNullValueInput | InputJsonValue
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    kind?: StringFieldUpdateOperationsInput | string
    url?: NullableStringFieldUpdateOperationsInput | string | null
    method?: NullableStringFieldUpdateOperationsInput | string | null
    httpStatus?: NullableIntFieldUpdateOperationsInput | number | null
    reqHeaders?: NullableJsonNullValueInput | InputJsonValue
    reqBody?: NullableStringFieldUpdateOperationsInput | string | null
    resHeaders?: NullableJsonNullValueInput | InputJsonValue
    resBody?: NullableStringFieldUpdateOperationsInput | string | null
    fields?: NullableJsonNullValueInput | InputJsonValue
    storage?: NullableJsonNullValueInput | InputJsonValue
    location?: NullableStringFieldUpdateOperationsInput | string | null
    referrer?: NullableStringFieldUpdateOperationsInput | string | null
    why?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type SessionCaptureUncheckedUpdateWithoutApplicationInput = {
    id?: StringFieldUpdateOperationsInput | string
    hostname?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    cookies?: JsonNullValueInput | InputJsonValue
    meta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    visitorId?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    cookieRaw?: NullableStringFieldUpdateOperationsInput | string | null
    setCookieRaw?: NullableJsonNullValueInput | InputJsonValue
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    kind?: StringFieldUpdateOperationsInput | string
    url?: NullableStringFieldUpdateOperationsInput | string | null
    method?: NullableStringFieldUpdateOperationsInput | string | null
    httpStatus?: NullableIntFieldUpdateOperationsInput | number | null
    reqHeaders?: NullableJsonNullValueInput | InputJsonValue
    reqBody?: NullableStringFieldUpdateOperationsInput | string | null
    resHeaders?: NullableJsonNullValueInput | InputJsonValue
    resBody?: NullableStringFieldUpdateOperationsInput | string | null
    fields?: NullableJsonNullValueInput | InputJsonValue
    storage?: NullableJsonNullValueInput | InputJsonValue
    location?: NullableStringFieldUpdateOperationsInput | string | null
    referrer?: NullableStringFieldUpdateOperationsInput | string | null
    why?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type SessionCaptureUncheckedUpdateManyWithoutApplicationInput = {
    id?: StringFieldUpdateOperationsInput | string
    hostname?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    cookies?: JsonNullValueInput | InputJsonValue
    meta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    visitorId?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    cookieRaw?: NullableStringFieldUpdateOperationsInput | string | null
    setCookieRaw?: NullableJsonNullValueInput | InputJsonValue
    ip?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    kind?: StringFieldUpdateOperationsInput | string
    url?: NullableStringFieldUpdateOperationsInput | string | null
    method?: NullableStringFieldUpdateOperationsInput | string | null
    httpStatus?: NullableIntFieldUpdateOperationsInput | number | null
    reqHeaders?: NullableJsonNullValueInput | InputJsonValue
    reqBody?: NullableStringFieldUpdateOperationsInput | string | null
    resHeaders?: NullableJsonNullValueInput | InputJsonValue
    resBody?: NullableStringFieldUpdateOperationsInput | string | null
    fields?: NullableJsonNullValueInput | InputJsonValue
    storage?: NullableJsonNullValueInput | InputJsonValue
    location?: NullableStringFieldUpdateOperationsInput | string | null
    referrer?: NullableStringFieldUpdateOperationsInput | string | null
    why?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type EventUpdateWithoutApplicationInput = {
    id?: StringFieldUpdateOperationsInput | string
    visitorId?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    meta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EventUncheckedUpdateWithoutApplicationInput = {
    id?: StringFieldUpdateOperationsInput | string
    visitorId?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    meta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EventUncheckedUpdateManyWithoutApplicationInput = {
    id?: StringFieldUpdateOperationsInput | string
    visitorId?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    meta?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use ApplicationCountOutputTypeDefaultArgs instead
     */
    export type ApplicationCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ApplicationCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ApplicationDefaultArgs instead
     */
    export type ApplicationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ApplicationDefaultArgs<ExtArgs>
    /**
     * @deprecated Use GoogleGrantDefaultArgs instead
     */
    export type GoogleGrantArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = GoogleGrantDefaultArgs<ExtArgs>
    /**
     * @deprecated Use SessionCaptureDefaultArgs instead
     */
    export type SessionCaptureArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = SessionCaptureDefaultArgs<ExtArgs>
    /**
     * @deprecated Use EventDefaultArgs instead
     */
    export type EventArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = EventDefaultArgs<ExtArgs>
    /**
     * @deprecated Use SettingDefaultArgs instead
     */
    export type SettingArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = SettingDefaultArgs<ExtArgs>

  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}