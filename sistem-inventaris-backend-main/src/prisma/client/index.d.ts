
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
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model RambuKategori
 * 
 */
export type RambuKategori = $Result.DefaultSelection<Prisma.$RambuKategoriPayload>
/**
 * Model Jalur
 * 
 */
export type Jalur = $Result.DefaultSelection<Prisma.$JalurPayload>
/**
 * Model Rambu
 * 
 */
export type Rambu = $Result.DefaultSelection<Prisma.$RambuPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const Role: {
  Admin: 'Admin',
  User: 'User'
};

export type Role = (typeof Role)[keyof typeof Role]

}

export type Role = $Enums.Role

export const Role: typeof $Enums.Role

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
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
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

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


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.rambuKategori`: Exposes CRUD operations for the **RambuKategori** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RambuKategoris
    * const rambuKategoris = await prisma.rambuKategori.findMany()
    * ```
    */
  get rambuKategori(): Prisma.RambuKategoriDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.jalur`: Exposes CRUD operations for the **Jalur** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Jalurs
    * const jalurs = await prisma.jalur.findMany()
    * ```
    */
  get jalur(): Prisma.JalurDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.rambu`: Exposes CRUD operations for the **Rambu** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Rambus
    * const rambus = await prisma.rambu.findMany()
    * ```
    */
  get rambu(): Prisma.RambuDelegate<ExtArgs, ClientOptions>;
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
   * Prisma Client JS version: 6.17.1
   * Query Engine version: 272a37d34178c2894197e17273bf937f25acdeac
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
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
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
    User: 'User',
    RambuKategori: 'RambuKategori',
    Jalur: 'Jalur',
    Rambu: 'Rambu'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "rambuKategori" | "jalur" | "rambu"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      RambuKategori: {
        payload: Prisma.$RambuKategoriPayload<ExtArgs>
        fields: Prisma.RambuKategoriFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RambuKategoriFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RambuKategoriPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RambuKategoriFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RambuKategoriPayload>
          }
          findFirst: {
            args: Prisma.RambuKategoriFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RambuKategoriPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RambuKategoriFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RambuKategoriPayload>
          }
          findMany: {
            args: Prisma.RambuKategoriFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RambuKategoriPayload>[]
          }
          create: {
            args: Prisma.RambuKategoriCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RambuKategoriPayload>
          }
          createMany: {
            args: Prisma.RambuKategoriCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.RambuKategoriDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RambuKategoriPayload>
          }
          update: {
            args: Prisma.RambuKategoriUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RambuKategoriPayload>
          }
          deleteMany: {
            args: Prisma.RambuKategoriDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RambuKategoriUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.RambuKategoriUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RambuKategoriPayload>
          }
          aggregate: {
            args: Prisma.RambuKategoriAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRambuKategori>
          }
          groupBy: {
            args: Prisma.RambuKategoriGroupByArgs<ExtArgs>
            result: $Utils.Optional<RambuKategoriGroupByOutputType>[]
          }
          count: {
            args: Prisma.RambuKategoriCountArgs<ExtArgs>
            result: $Utils.Optional<RambuKategoriCountAggregateOutputType> | number
          }
        }
      }
      Jalur: {
        payload: Prisma.$JalurPayload<ExtArgs>
        fields: Prisma.JalurFieldRefs
        operations: {
          findUnique: {
            args: Prisma.JalurFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JalurPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.JalurFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JalurPayload>
          }
          findFirst: {
            args: Prisma.JalurFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JalurPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.JalurFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JalurPayload>
          }
          findMany: {
            args: Prisma.JalurFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JalurPayload>[]
          }
          create: {
            args: Prisma.JalurCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JalurPayload>
          }
          createMany: {
            args: Prisma.JalurCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.JalurDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JalurPayload>
          }
          update: {
            args: Prisma.JalurUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JalurPayload>
          }
          deleteMany: {
            args: Prisma.JalurDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.JalurUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.JalurUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JalurPayload>
          }
          aggregate: {
            args: Prisma.JalurAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateJalur>
          }
          groupBy: {
            args: Prisma.JalurGroupByArgs<ExtArgs>
            result: $Utils.Optional<JalurGroupByOutputType>[]
          }
          count: {
            args: Prisma.JalurCountArgs<ExtArgs>
            result: $Utils.Optional<JalurCountAggregateOutputType> | number
          }
        }
      }
      Rambu: {
        payload: Prisma.$RambuPayload<ExtArgs>
        fields: Prisma.RambuFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RambuFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RambuPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RambuFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RambuPayload>
          }
          findFirst: {
            args: Prisma.RambuFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RambuPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RambuFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RambuPayload>
          }
          findMany: {
            args: Prisma.RambuFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RambuPayload>[]
          }
          create: {
            args: Prisma.RambuCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RambuPayload>
          }
          createMany: {
            args: Prisma.RambuCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.RambuDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RambuPayload>
          }
          update: {
            args: Prisma.RambuUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RambuPayload>
          }
          deleteMany: {
            args: Prisma.RambuDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RambuUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.RambuUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RambuPayload>
          }
          aggregate: {
            args: Prisma.RambuAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRambu>
          }
          groupBy: {
            args: Prisma.RambuGroupByArgs<ExtArgs>
            result: $Utils.Optional<RambuGroupByOutputType>[]
          }
          count: {
            args: Prisma.RambuCountArgs<ExtArgs>
            result: $Utils.Optional<RambuCountAggregateOutputType> | number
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
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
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
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    rambuKategori?: RambuKategoriOmit
    jalur?: JalurOmit
    rambu?: RambuOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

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
    | 'updateManyAndReturn'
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
   * Count Type RambuKategoriCountOutputType
   */

  export type RambuKategoriCountOutputType = {
    rambus: number
  }

  export type RambuKategoriCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    rambus?: boolean | RambuKategoriCountOutputTypeCountRambusArgs
  }

  // Custom InputTypes
  /**
   * RambuKategoriCountOutputType without action
   */
  export type RambuKategoriCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RambuKategoriCountOutputType
     */
    select?: RambuKategoriCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RambuKategoriCountOutputType without action
   */
  export type RambuKategoriCountOutputTypeCountRambusArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RambuWhereInput
  }


  /**
   * Count Type JalurCountOutputType
   */

  export type JalurCountOutputType = {
    rambus: number
  }

  export type JalurCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    rambus?: boolean | JalurCountOutputTypeCountRambusArgs
  }

  // Custom InputTypes
  /**
   * JalurCountOutputType without action
   */
  export type JalurCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JalurCountOutputType
     */
    select?: JalurCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * JalurCountOutputType without action
   */
  export type JalurCountOutputTypeCountRambusArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RambuWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserAvgAggregateOutputType = {
    id: number | null
  }

  export type UserSumAggregateOutputType = {
    id: number | null
  }

  export type UserMinAggregateOutputType = {
    id: number | null
    email: string | null
    name: string | null
    password: string | null
    role: $Enums.Role | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: number | null
    email: string | null
    name: string | null
    password: string | null
    role: $Enums.Role | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    email: number
    name: number
    password: number
    role: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserAvgAggregateInputType = {
    id?: true
  }

  export type UserSumAggregateInputType = {
    id?: true
  }

  export type UserMinAggregateInputType = {
    id?: true
    email?: true
    name?: true
    password?: true
    role?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    email?: true
    name?: true
    password?: true
    role?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    email?: true
    name?: true
    password?: true
    role?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _avg?: UserAvgAggregateInputType
    _sum?: UserSumAggregateInputType
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: number
    email: string
    name: string
    password: string
    role: $Enums.Role
    createdAt: Date
    updatedAt: Date
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    name?: boolean
    password?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>



  export type UserSelectScalar = {
    id?: boolean
    email?: boolean
    name?: boolean
    password?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "name" | "password" | "role" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      email: string
      name: string
      password: string
      role: $Enums.Role
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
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
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'Int'>
    readonly email: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'Role'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
  }


  /**
   * Model RambuKategori
   */

  export type AggregateRambuKategori = {
    _count: RambuKategoriCountAggregateOutputType | null
    _avg: RambuKategoriAvgAggregateOutputType | null
    _sum: RambuKategoriSumAggregateOutputType | null
    _min: RambuKategoriMinAggregateOutputType | null
    _max: RambuKategoriMaxAggregateOutputType | null
  }

  export type RambuKategoriAvgAggregateOutputType = {
    id: number | null
  }

  export type RambuKategoriSumAggregateOutputType = {
    id: number | null
  }

  export type RambuKategoriMinAggregateOutputType = {
    id: number | null
    nama: string | null
    keterangan: string | null
  }

  export type RambuKategoriMaxAggregateOutputType = {
    id: number | null
    nama: string | null
    keterangan: string | null
  }

  export type RambuKategoriCountAggregateOutputType = {
    id: number
    nama: number
    keterangan: number
    _all: number
  }


  export type RambuKategoriAvgAggregateInputType = {
    id?: true
  }

  export type RambuKategoriSumAggregateInputType = {
    id?: true
  }

  export type RambuKategoriMinAggregateInputType = {
    id?: true
    nama?: true
    keterangan?: true
  }

  export type RambuKategoriMaxAggregateInputType = {
    id?: true
    nama?: true
    keterangan?: true
  }

  export type RambuKategoriCountAggregateInputType = {
    id?: true
    nama?: true
    keterangan?: true
    _all?: true
  }

  export type RambuKategoriAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RambuKategori to aggregate.
     */
    where?: RambuKategoriWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RambuKategoris to fetch.
     */
    orderBy?: RambuKategoriOrderByWithRelationInput | RambuKategoriOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RambuKategoriWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RambuKategoris from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RambuKategoris.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RambuKategoris
    **/
    _count?: true | RambuKategoriCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RambuKategoriAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RambuKategoriSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RambuKategoriMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RambuKategoriMaxAggregateInputType
  }

  export type GetRambuKategoriAggregateType<T extends RambuKategoriAggregateArgs> = {
        [P in keyof T & keyof AggregateRambuKategori]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRambuKategori[P]>
      : GetScalarType<T[P], AggregateRambuKategori[P]>
  }




  export type RambuKategoriGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RambuKategoriWhereInput
    orderBy?: RambuKategoriOrderByWithAggregationInput | RambuKategoriOrderByWithAggregationInput[]
    by: RambuKategoriScalarFieldEnum[] | RambuKategoriScalarFieldEnum
    having?: RambuKategoriScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RambuKategoriCountAggregateInputType | true
    _avg?: RambuKategoriAvgAggregateInputType
    _sum?: RambuKategoriSumAggregateInputType
    _min?: RambuKategoriMinAggregateInputType
    _max?: RambuKategoriMaxAggregateInputType
  }

  export type RambuKategoriGroupByOutputType = {
    id: number
    nama: string
    keterangan: string | null
    _count: RambuKategoriCountAggregateOutputType | null
    _avg: RambuKategoriAvgAggregateOutputType | null
    _sum: RambuKategoriSumAggregateOutputType | null
    _min: RambuKategoriMinAggregateOutputType | null
    _max: RambuKategoriMaxAggregateOutputType | null
  }

  type GetRambuKategoriGroupByPayload<T extends RambuKategoriGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RambuKategoriGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RambuKategoriGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RambuKategoriGroupByOutputType[P]>
            : GetScalarType<T[P], RambuKategoriGroupByOutputType[P]>
        }
      >
    >


  export type RambuKategoriSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nama?: boolean
    keterangan?: boolean
    rambus?: boolean | RambuKategori$rambusArgs<ExtArgs>
    _count?: boolean | RambuKategoriCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["rambuKategori"]>



  export type RambuKategoriSelectScalar = {
    id?: boolean
    nama?: boolean
    keterangan?: boolean
  }

  export type RambuKategoriOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nama" | "keterangan", ExtArgs["result"]["rambuKategori"]>
  export type RambuKategoriInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    rambus?: boolean | RambuKategori$rambusArgs<ExtArgs>
    _count?: boolean | RambuKategoriCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $RambuKategoriPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RambuKategori"
    objects: {
      rambus: Prisma.$RambuPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      nama: string
      keterangan: string | null
    }, ExtArgs["result"]["rambuKategori"]>
    composites: {}
  }

  type RambuKategoriGetPayload<S extends boolean | null | undefined | RambuKategoriDefaultArgs> = $Result.GetResult<Prisma.$RambuKategoriPayload, S>

  type RambuKategoriCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RambuKategoriFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RambuKategoriCountAggregateInputType | true
    }

  export interface RambuKategoriDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RambuKategori'], meta: { name: 'RambuKategori' } }
    /**
     * Find zero or one RambuKategori that matches the filter.
     * @param {RambuKategoriFindUniqueArgs} args - Arguments to find a RambuKategori
     * @example
     * // Get one RambuKategori
     * const rambuKategori = await prisma.rambuKategori.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RambuKategoriFindUniqueArgs>(args: SelectSubset<T, RambuKategoriFindUniqueArgs<ExtArgs>>): Prisma__RambuKategoriClient<$Result.GetResult<Prisma.$RambuKategoriPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one RambuKategori that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RambuKategoriFindUniqueOrThrowArgs} args - Arguments to find a RambuKategori
     * @example
     * // Get one RambuKategori
     * const rambuKategori = await prisma.rambuKategori.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RambuKategoriFindUniqueOrThrowArgs>(args: SelectSubset<T, RambuKategoriFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RambuKategoriClient<$Result.GetResult<Prisma.$RambuKategoriPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RambuKategori that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RambuKategoriFindFirstArgs} args - Arguments to find a RambuKategori
     * @example
     * // Get one RambuKategori
     * const rambuKategori = await prisma.rambuKategori.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RambuKategoriFindFirstArgs>(args?: SelectSubset<T, RambuKategoriFindFirstArgs<ExtArgs>>): Prisma__RambuKategoriClient<$Result.GetResult<Prisma.$RambuKategoriPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RambuKategori that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RambuKategoriFindFirstOrThrowArgs} args - Arguments to find a RambuKategori
     * @example
     * // Get one RambuKategori
     * const rambuKategori = await prisma.rambuKategori.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RambuKategoriFindFirstOrThrowArgs>(args?: SelectSubset<T, RambuKategoriFindFirstOrThrowArgs<ExtArgs>>): Prisma__RambuKategoriClient<$Result.GetResult<Prisma.$RambuKategoriPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more RambuKategoris that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RambuKategoriFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RambuKategoris
     * const rambuKategoris = await prisma.rambuKategori.findMany()
     * 
     * // Get first 10 RambuKategoris
     * const rambuKategoris = await prisma.rambuKategori.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const rambuKategoriWithIdOnly = await prisma.rambuKategori.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RambuKategoriFindManyArgs>(args?: SelectSubset<T, RambuKategoriFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RambuKategoriPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a RambuKategori.
     * @param {RambuKategoriCreateArgs} args - Arguments to create a RambuKategori.
     * @example
     * // Create one RambuKategori
     * const RambuKategori = await prisma.rambuKategori.create({
     *   data: {
     *     // ... data to create a RambuKategori
     *   }
     * })
     * 
     */
    create<T extends RambuKategoriCreateArgs>(args: SelectSubset<T, RambuKategoriCreateArgs<ExtArgs>>): Prisma__RambuKategoriClient<$Result.GetResult<Prisma.$RambuKategoriPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many RambuKategoris.
     * @param {RambuKategoriCreateManyArgs} args - Arguments to create many RambuKategoris.
     * @example
     * // Create many RambuKategoris
     * const rambuKategori = await prisma.rambuKategori.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RambuKategoriCreateManyArgs>(args?: SelectSubset<T, RambuKategoriCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a RambuKategori.
     * @param {RambuKategoriDeleteArgs} args - Arguments to delete one RambuKategori.
     * @example
     * // Delete one RambuKategori
     * const RambuKategori = await prisma.rambuKategori.delete({
     *   where: {
     *     // ... filter to delete one RambuKategori
     *   }
     * })
     * 
     */
    delete<T extends RambuKategoriDeleteArgs>(args: SelectSubset<T, RambuKategoriDeleteArgs<ExtArgs>>): Prisma__RambuKategoriClient<$Result.GetResult<Prisma.$RambuKategoriPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one RambuKategori.
     * @param {RambuKategoriUpdateArgs} args - Arguments to update one RambuKategori.
     * @example
     * // Update one RambuKategori
     * const rambuKategori = await prisma.rambuKategori.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RambuKategoriUpdateArgs>(args: SelectSubset<T, RambuKategoriUpdateArgs<ExtArgs>>): Prisma__RambuKategoriClient<$Result.GetResult<Prisma.$RambuKategoriPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more RambuKategoris.
     * @param {RambuKategoriDeleteManyArgs} args - Arguments to filter RambuKategoris to delete.
     * @example
     * // Delete a few RambuKategoris
     * const { count } = await prisma.rambuKategori.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RambuKategoriDeleteManyArgs>(args?: SelectSubset<T, RambuKategoriDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RambuKategoris.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RambuKategoriUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RambuKategoris
     * const rambuKategori = await prisma.rambuKategori.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RambuKategoriUpdateManyArgs>(args: SelectSubset<T, RambuKategoriUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one RambuKategori.
     * @param {RambuKategoriUpsertArgs} args - Arguments to update or create a RambuKategori.
     * @example
     * // Update or create a RambuKategori
     * const rambuKategori = await prisma.rambuKategori.upsert({
     *   create: {
     *     // ... data to create a RambuKategori
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RambuKategori we want to update
     *   }
     * })
     */
    upsert<T extends RambuKategoriUpsertArgs>(args: SelectSubset<T, RambuKategoriUpsertArgs<ExtArgs>>): Prisma__RambuKategoriClient<$Result.GetResult<Prisma.$RambuKategoriPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of RambuKategoris.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RambuKategoriCountArgs} args - Arguments to filter RambuKategoris to count.
     * @example
     * // Count the number of RambuKategoris
     * const count = await prisma.rambuKategori.count({
     *   where: {
     *     // ... the filter for the RambuKategoris we want to count
     *   }
     * })
    **/
    count<T extends RambuKategoriCountArgs>(
      args?: Subset<T, RambuKategoriCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RambuKategoriCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RambuKategori.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RambuKategoriAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends RambuKategoriAggregateArgs>(args: Subset<T, RambuKategoriAggregateArgs>): Prisma.PrismaPromise<GetRambuKategoriAggregateType<T>>

    /**
     * Group by RambuKategori.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RambuKategoriGroupByArgs} args - Group by arguments.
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
      T extends RambuKategoriGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RambuKategoriGroupByArgs['orderBy'] }
        : { orderBy?: RambuKategoriGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, RambuKategoriGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRambuKategoriGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RambuKategori model
   */
  readonly fields: RambuKategoriFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RambuKategori.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RambuKategoriClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    rambus<T extends RambuKategori$rambusArgs<ExtArgs> = {}>(args?: Subset<T, RambuKategori$rambusArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RambuPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the RambuKategori model
   */
  interface RambuKategoriFieldRefs {
    readonly id: FieldRef<"RambuKategori", 'Int'>
    readonly nama: FieldRef<"RambuKategori", 'String'>
    readonly keterangan: FieldRef<"RambuKategori", 'String'>
  }
    

  // Custom InputTypes
  /**
   * RambuKategori findUnique
   */
  export type RambuKategoriFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RambuKategori
     */
    select?: RambuKategoriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RambuKategori
     */
    omit?: RambuKategoriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RambuKategoriInclude<ExtArgs> | null
    /**
     * Filter, which RambuKategori to fetch.
     */
    where: RambuKategoriWhereUniqueInput
  }

  /**
   * RambuKategori findUniqueOrThrow
   */
  export type RambuKategoriFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RambuKategori
     */
    select?: RambuKategoriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RambuKategori
     */
    omit?: RambuKategoriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RambuKategoriInclude<ExtArgs> | null
    /**
     * Filter, which RambuKategori to fetch.
     */
    where: RambuKategoriWhereUniqueInput
  }

  /**
   * RambuKategori findFirst
   */
  export type RambuKategoriFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RambuKategori
     */
    select?: RambuKategoriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RambuKategori
     */
    omit?: RambuKategoriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RambuKategoriInclude<ExtArgs> | null
    /**
     * Filter, which RambuKategori to fetch.
     */
    where?: RambuKategoriWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RambuKategoris to fetch.
     */
    orderBy?: RambuKategoriOrderByWithRelationInput | RambuKategoriOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RambuKategoris.
     */
    cursor?: RambuKategoriWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RambuKategoris from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RambuKategoris.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RambuKategoris.
     */
    distinct?: RambuKategoriScalarFieldEnum | RambuKategoriScalarFieldEnum[]
  }

  /**
   * RambuKategori findFirstOrThrow
   */
  export type RambuKategoriFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RambuKategori
     */
    select?: RambuKategoriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RambuKategori
     */
    omit?: RambuKategoriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RambuKategoriInclude<ExtArgs> | null
    /**
     * Filter, which RambuKategori to fetch.
     */
    where?: RambuKategoriWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RambuKategoris to fetch.
     */
    orderBy?: RambuKategoriOrderByWithRelationInput | RambuKategoriOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RambuKategoris.
     */
    cursor?: RambuKategoriWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RambuKategoris from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RambuKategoris.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RambuKategoris.
     */
    distinct?: RambuKategoriScalarFieldEnum | RambuKategoriScalarFieldEnum[]
  }

  /**
   * RambuKategori findMany
   */
  export type RambuKategoriFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RambuKategori
     */
    select?: RambuKategoriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RambuKategori
     */
    omit?: RambuKategoriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RambuKategoriInclude<ExtArgs> | null
    /**
     * Filter, which RambuKategoris to fetch.
     */
    where?: RambuKategoriWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RambuKategoris to fetch.
     */
    orderBy?: RambuKategoriOrderByWithRelationInput | RambuKategoriOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RambuKategoris.
     */
    cursor?: RambuKategoriWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RambuKategoris from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RambuKategoris.
     */
    skip?: number
    distinct?: RambuKategoriScalarFieldEnum | RambuKategoriScalarFieldEnum[]
  }

  /**
   * RambuKategori create
   */
  export type RambuKategoriCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RambuKategori
     */
    select?: RambuKategoriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RambuKategori
     */
    omit?: RambuKategoriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RambuKategoriInclude<ExtArgs> | null
    /**
     * The data needed to create a RambuKategori.
     */
    data: XOR<RambuKategoriCreateInput, RambuKategoriUncheckedCreateInput>
  }

  /**
   * RambuKategori createMany
   */
  export type RambuKategoriCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RambuKategoris.
     */
    data: RambuKategoriCreateManyInput | RambuKategoriCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RambuKategori update
   */
  export type RambuKategoriUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RambuKategori
     */
    select?: RambuKategoriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RambuKategori
     */
    omit?: RambuKategoriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RambuKategoriInclude<ExtArgs> | null
    /**
     * The data needed to update a RambuKategori.
     */
    data: XOR<RambuKategoriUpdateInput, RambuKategoriUncheckedUpdateInput>
    /**
     * Choose, which RambuKategori to update.
     */
    where: RambuKategoriWhereUniqueInput
  }

  /**
   * RambuKategori updateMany
   */
  export type RambuKategoriUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RambuKategoris.
     */
    data: XOR<RambuKategoriUpdateManyMutationInput, RambuKategoriUncheckedUpdateManyInput>
    /**
     * Filter which RambuKategoris to update
     */
    where?: RambuKategoriWhereInput
    /**
     * Limit how many RambuKategoris to update.
     */
    limit?: number
  }

  /**
   * RambuKategori upsert
   */
  export type RambuKategoriUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RambuKategori
     */
    select?: RambuKategoriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RambuKategori
     */
    omit?: RambuKategoriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RambuKategoriInclude<ExtArgs> | null
    /**
     * The filter to search for the RambuKategori to update in case it exists.
     */
    where: RambuKategoriWhereUniqueInput
    /**
     * In case the RambuKategori found by the `where` argument doesn't exist, create a new RambuKategori with this data.
     */
    create: XOR<RambuKategoriCreateInput, RambuKategoriUncheckedCreateInput>
    /**
     * In case the RambuKategori was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RambuKategoriUpdateInput, RambuKategoriUncheckedUpdateInput>
  }

  /**
   * RambuKategori delete
   */
  export type RambuKategoriDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RambuKategori
     */
    select?: RambuKategoriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RambuKategori
     */
    omit?: RambuKategoriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RambuKategoriInclude<ExtArgs> | null
    /**
     * Filter which RambuKategori to delete.
     */
    where: RambuKategoriWhereUniqueInput
  }

  /**
   * RambuKategori deleteMany
   */
  export type RambuKategoriDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RambuKategoris to delete
     */
    where?: RambuKategoriWhereInput
    /**
     * Limit how many RambuKategoris to delete.
     */
    limit?: number
  }

  /**
   * RambuKategori.rambus
   */
  export type RambuKategori$rambusArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rambu
     */
    select?: RambuSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rambu
     */
    omit?: RambuOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RambuInclude<ExtArgs> | null
    where?: RambuWhereInput
    orderBy?: RambuOrderByWithRelationInput | RambuOrderByWithRelationInput[]
    cursor?: RambuWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RambuScalarFieldEnum | RambuScalarFieldEnum[]
  }

  /**
   * RambuKategori without action
   */
  export type RambuKategoriDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RambuKategori
     */
    select?: RambuKategoriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RambuKategori
     */
    omit?: RambuKategoriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RambuKategoriInclude<ExtArgs> | null
  }


  /**
   * Model Jalur
   */

  export type AggregateJalur = {
    _count: JalurCountAggregateOutputType | null
    _avg: JalurAvgAggregateOutputType | null
    _sum: JalurSumAggregateOutputType | null
    _min: JalurMinAggregateOutputType | null
    _max: JalurMaxAggregateOutputType | null
  }

  export type JalurAvgAggregateOutputType = {
    id: number | null
  }

  export type JalurSumAggregateOutputType = {
    id: number | null
  }

  export type JalurMinAggregateOutputType = {
    id: number | null
    kodeJalur: string | null
    arah: string | null
  }

  export type JalurMaxAggregateOutputType = {
    id: number | null
    kodeJalur: string | null
    arah: string | null
  }

  export type JalurCountAggregateOutputType = {
    id: number
    kodeJalur: number
    arah: number
    _all: number
  }


  export type JalurAvgAggregateInputType = {
    id?: true
  }

  export type JalurSumAggregateInputType = {
    id?: true
  }

  export type JalurMinAggregateInputType = {
    id?: true
    kodeJalur?: true
    arah?: true
  }

  export type JalurMaxAggregateInputType = {
    id?: true
    kodeJalur?: true
    arah?: true
  }

  export type JalurCountAggregateInputType = {
    id?: true
    kodeJalur?: true
    arah?: true
    _all?: true
  }

  export type JalurAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Jalur to aggregate.
     */
    where?: JalurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Jalurs to fetch.
     */
    orderBy?: JalurOrderByWithRelationInput | JalurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: JalurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Jalurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Jalurs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Jalurs
    **/
    _count?: true | JalurCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: JalurAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: JalurSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: JalurMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: JalurMaxAggregateInputType
  }

  export type GetJalurAggregateType<T extends JalurAggregateArgs> = {
        [P in keyof T & keyof AggregateJalur]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateJalur[P]>
      : GetScalarType<T[P], AggregateJalur[P]>
  }




  export type JalurGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: JalurWhereInput
    orderBy?: JalurOrderByWithAggregationInput | JalurOrderByWithAggregationInput[]
    by: JalurScalarFieldEnum[] | JalurScalarFieldEnum
    having?: JalurScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: JalurCountAggregateInputType | true
    _avg?: JalurAvgAggregateInputType
    _sum?: JalurSumAggregateInputType
    _min?: JalurMinAggregateInputType
    _max?: JalurMaxAggregateInputType
  }

  export type JalurGroupByOutputType = {
    id: number
    kodeJalur: string
    arah: string
    _count: JalurCountAggregateOutputType | null
    _avg: JalurAvgAggregateOutputType | null
    _sum: JalurSumAggregateOutputType | null
    _min: JalurMinAggregateOutputType | null
    _max: JalurMaxAggregateOutputType | null
  }

  type GetJalurGroupByPayload<T extends JalurGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<JalurGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof JalurGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], JalurGroupByOutputType[P]>
            : GetScalarType<T[P], JalurGroupByOutputType[P]>
        }
      >
    >


  export type JalurSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kodeJalur?: boolean
    arah?: boolean
    rambus?: boolean | Jalur$rambusArgs<ExtArgs>
    _count?: boolean | JalurCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["jalur"]>



  export type JalurSelectScalar = {
    id?: boolean
    kodeJalur?: boolean
    arah?: boolean
  }

  export type JalurOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "kodeJalur" | "arah", ExtArgs["result"]["jalur"]>
  export type JalurInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    rambus?: boolean | Jalur$rambusArgs<ExtArgs>
    _count?: boolean | JalurCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $JalurPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Jalur"
    objects: {
      rambus: Prisma.$RambuPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      kodeJalur: string
      arah: string
    }, ExtArgs["result"]["jalur"]>
    composites: {}
  }

  type JalurGetPayload<S extends boolean | null | undefined | JalurDefaultArgs> = $Result.GetResult<Prisma.$JalurPayload, S>

  type JalurCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<JalurFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: JalurCountAggregateInputType | true
    }

  export interface JalurDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Jalur'], meta: { name: 'Jalur' } }
    /**
     * Find zero or one Jalur that matches the filter.
     * @param {JalurFindUniqueArgs} args - Arguments to find a Jalur
     * @example
     * // Get one Jalur
     * const jalur = await prisma.jalur.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends JalurFindUniqueArgs>(args: SelectSubset<T, JalurFindUniqueArgs<ExtArgs>>): Prisma__JalurClient<$Result.GetResult<Prisma.$JalurPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Jalur that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {JalurFindUniqueOrThrowArgs} args - Arguments to find a Jalur
     * @example
     * // Get one Jalur
     * const jalur = await prisma.jalur.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends JalurFindUniqueOrThrowArgs>(args: SelectSubset<T, JalurFindUniqueOrThrowArgs<ExtArgs>>): Prisma__JalurClient<$Result.GetResult<Prisma.$JalurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Jalur that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JalurFindFirstArgs} args - Arguments to find a Jalur
     * @example
     * // Get one Jalur
     * const jalur = await prisma.jalur.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends JalurFindFirstArgs>(args?: SelectSubset<T, JalurFindFirstArgs<ExtArgs>>): Prisma__JalurClient<$Result.GetResult<Prisma.$JalurPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Jalur that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JalurFindFirstOrThrowArgs} args - Arguments to find a Jalur
     * @example
     * // Get one Jalur
     * const jalur = await prisma.jalur.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends JalurFindFirstOrThrowArgs>(args?: SelectSubset<T, JalurFindFirstOrThrowArgs<ExtArgs>>): Prisma__JalurClient<$Result.GetResult<Prisma.$JalurPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Jalurs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JalurFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Jalurs
     * const jalurs = await prisma.jalur.findMany()
     * 
     * // Get first 10 Jalurs
     * const jalurs = await prisma.jalur.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const jalurWithIdOnly = await prisma.jalur.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends JalurFindManyArgs>(args?: SelectSubset<T, JalurFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JalurPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Jalur.
     * @param {JalurCreateArgs} args - Arguments to create a Jalur.
     * @example
     * // Create one Jalur
     * const Jalur = await prisma.jalur.create({
     *   data: {
     *     // ... data to create a Jalur
     *   }
     * })
     * 
     */
    create<T extends JalurCreateArgs>(args: SelectSubset<T, JalurCreateArgs<ExtArgs>>): Prisma__JalurClient<$Result.GetResult<Prisma.$JalurPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Jalurs.
     * @param {JalurCreateManyArgs} args - Arguments to create many Jalurs.
     * @example
     * // Create many Jalurs
     * const jalur = await prisma.jalur.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends JalurCreateManyArgs>(args?: SelectSubset<T, JalurCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Jalur.
     * @param {JalurDeleteArgs} args - Arguments to delete one Jalur.
     * @example
     * // Delete one Jalur
     * const Jalur = await prisma.jalur.delete({
     *   where: {
     *     // ... filter to delete one Jalur
     *   }
     * })
     * 
     */
    delete<T extends JalurDeleteArgs>(args: SelectSubset<T, JalurDeleteArgs<ExtArgs>>): Prisma__JalurClient<$Result.GetResult<Prisma.$JalurPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Jalur.
     * @param {JalurUpdateArgs} args - Arguments to update one Jalur.
     * @example
     * // Update one Jalur
     * const jalur = await prisma.jalur.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends JalurUpdateArgs>(args: SelectSubset<T, JalurUpdateArgs<ExtArgs>>): Prisma__JalurClient<$Result.GetResult<Prisma.$JalurPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Jalurs.
     * @param {JalurDeleteManyArgs} args - Arguments to filter Jalurs to delete.
     * @example
     * // Delete a few Jalurs
     * const { count } = await prisma.jalur.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends JalurDeleteManyArgs>(args?: SelectSubset<T, JalurDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Jalurs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JalurUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Jalurs
     * const jalur = await prisma.jalur.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends JalurUpdateManyArgs>(args: SelectSubset<T, JalurUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Jalur.
     * @param {JalurUpsertArgs} args - Arguments to update or create a Jalur.
     * @example
     * // Update or create a Jalur
     * const jalur = await prisma.jalur.upsert({
     *   create: {
     *     // ... data to create a Jalur
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Jalur we want to update
     *   }
     * })
     */
    upsert<T extends JalurUpsertArgs>(args: SelectSubset<T, JalurUpsertArgs<ExtArgs>>): Prisma__JalurClient<$Result.GetResult<Prisma.$JalurPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Jalurs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JalurCountArgs} args - Arguments to filter Jalurs to count.
     * @example
     * // Count the number of Jalurs
     * const count = await prisma.jalur.count({
     *   where: {
     *     // ... the filter for the Jalurs we want to count
     *   }
     * })
    **/
    count<T extends JalurCountArgs>(
      args?: Subset<T, JalurCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], JalurCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Jalur.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JalurAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends JalurAggregateArgs>(args: Subset<T, JalurAggregateArgs>): Prisma.PrismaPromise<GetJalurAggregateType<T>>

    /**
     * Group by Jalur.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JalurGroupByArgs} args - Group by arguments.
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
      T extends JalurGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: JalurGroupByArgs['orderBy'] }
        : { orderBy?: JalurGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, JalurGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetJalurGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Jalur model
   */
  readonly fields: JalurFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Jalur.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__JalurClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    rambus<T extends Jalur$rambusArgs<ExtArgs> = {}>(args?: Subset<T, Jalur$rambusArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RambuPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Jalur model
   */
  interface JalurFieldRefs {
    readonly id: FieldRef<"Jalur", 'Int'>
    readonly kodeJalur: FieldRef<"Jalur", 'String'>
    readonly arah: FieldRef<"Jalur", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Jalur findUnique
   */
  export type JalurFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Jalur
     */
    select?: JalurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Jalur
     */
    omit?: JalurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JalurInclude<ExtArgs> | null
    /**
     * Filter, which Jalur to fetch.
     */
    where: JalurWhereUniqueInput
  }

  /**
   * Jalur findUniqueOrThrow
   */
  export type JalurFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Jalur
     */
    select?: JalurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Jalur
     */
    omit?: JalurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JalurInclude<ExtArgs> | null
    /**
     * Filter, which Jalur to fetch.
     */
    where: JalurWhereUniqueInput
  }

  /**
   * Jalur findFirst
   */
  export type JalurFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Jalur
     */
    select?: JalurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Jalur
     */
    omit?: JalurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JalurInclude<ExtArgs> | null
    /**
     * Filter, which Jalur to fetch.
     */
    where?: JalurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Jalurs to fetch.
     */
    orderBy?: JalurOrderByWithRelationInput | JalurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Jalurs.
     */
    cursor?: JalurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Jalurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Jalurs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Jalurs.
     */
    distinct?: JalurScalarFieldEnum | JalurScalarFieldEnum[]
  }

  /**
   * Jalur findFirstOrThrow
   */
  export type JalurFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Jalur
     */
    select?: JalurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Jalur
     */
    omit?: JalurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JalurInclude<ExtArgs> | null
    /**
     * Filter, which Jalur to fetch.
     */
    where?: JalurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Jalurs to fetch.
     */
    orderBy?: JalurOrderByWithRelationInput | JalurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Jalurs.
     */
    cursor?: JalurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Jalurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Jalurs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Jalurs.
     */
    distinct?: JalurScalarFieldEnum | JalurScalarFieldEnum[]
  }

  /**
   * Jalur findMany
   */
  export type JalurFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Jalur
     */
    select?: JalurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Jalur
     */
    omit?: JalurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JalurInclude<ExtArgs> | null
    /**
     * Filter, which Jalurs to fetch.
     */
    where?: JalurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Jalurs to fetch.
     */
    orderBy?: JalurOrderByWithRelationInput | JalurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Jalurs.
     */
    cursor?: JalurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Jalurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Jalurs.
     */
    skip?: number
    distinct?: JalurScalarFieldEnum | JalurScalarFieldEnum[]
  }

  /**
   * Jalur create
   */
  export type JalurCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Jalur
     */
    select?: JalurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Jalur
     */
    omit?: JalurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JalurInclude<ExtArgs> | null
    /**
     * The data needed to create a Jalur.
     */
    data: XOR<JalurCreateInput, JalurUncheckedCreateInput>
  }

  /**
   * Jalur createMany
   */
  export type JalurCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Jalurs.
     */
    data: JalurCreateManyInput | JalurCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Jalur update
   */
  export type JalurUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Jalur
     */
    select?: JalurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Jalur
     */
    omit?: JalurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JalurInclude<ExtArgs> | null
    /**
     * The data needed to update a Jalur.
     */
    data: XOR<JalurUpdateInput, JalurUncheckedUpdateInput>
    /**
     * Choose, which Jalur to update.
     */
    where: JalurWhereUniqueInput
  }

  /**
   * Jalur updateMany
   */
  export type JalurUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Jalurs.
     */
    data: XOR<JalurUpdateManyMutationInput, JalurUncheckedUpdateManyInput>
    /**
     * Filter which Jalurs to update
     */
    where?: JalurWhereInput
    /**
     * Limit how many Jalurs to update.
     */
    limit?: number
  }

  /**
   * Jalur upsert
   */
  export type JalurUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Jalur
     */
    select?: JalurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Jalur
     */
    omit?: JalurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JalurInclude<ExtArgs> | null
    /**
     * The filter to search for the Jalur to update in case it exists.
     */
    where: JalurWhereUniqueInput
    /**
     * In case the Jalur found by the `where` argument doesn't exist, create a new Jalur with this data.
     */
    create: XOR<JalurCreateInput, JalurUncheckedCreateInput>
    /**
     * In case the Jalur was found with the provided `where` argument, update it with this data.
     */
    update: XOR<JalurUpdateInput, JalurUncheckedUpdateInput>
  }

  /**
   * Jalur delete
   */
  export type JalurDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Jalur
     */
    select?: JalurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Jalur
     */
    omit?: JalurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JalurInclude<ExtArgs> | null
    /**
     * Filter which Jalur to delete.
     */
    where: JalurWhereUniqueInput
  }

  /**
   * Jalur deleteMany
   */
  export type JalurDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Jalurs to delete
     */
    where?: JalurWhereInput
    /**
     * Limit how many Jalurs to delete.
     */
    limit?: number
  }

  /**
   * Jalur.rambus
   */
  export type Jalur$rambusArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rambu
     */
    select?: RambuSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rambu
     */
    omit?: RambuOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RambuInclude<ExtArgs> | null
    where?: RambuWhereInput
    orderBy?: RambuOrderByWithRelationInput | RambuOrderByWithRelationInput[]
    cursor?: RambuWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RambuScalarFieldEnum | RambuScalarFieldEnum[]
  }

  /**
   * Jalur without action
   */
  export type JalurDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Jalur
     */
    select?: JalurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Jalur
     */
    omit?: JalurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JalurInclude<ExtArgs> | null
  }


  /**
   * Model Rambu
   */

  export type AggregateRambu = {
    _count: RambuCountAggregateOutputType | null
    _avg: RambuAvgAggregateOutputType | null
    _sum: RambuSumAggregateOutputType | null
    _min: RambuMinAggregateOutputType | null
    _max: RambuMaxAggregateOutputType | null
  }

  export type RambuAvgAggregateOutputType = {
    id: number | null
    latitude: number | null
    longitude: number | null
    jumlah: number | null
    kategoriId: number | null
    jalurId: number | null
  }

  export type RambuSumAggregateOutputType = {
    id: number | null
    latitude: number | null
    longitude: number | null
    jumlah: number | null
    kategoriId: number | null
    jalurId: number | null
  }

  export type RambuMinAggregateOutputType = {
    id: number | null
    namaRambu: string | null
    sta: string | null
    latitude: number | null
    longitude: number | null
    jumlah: number | null
    tanggalPemasangan: Date | null
    tanggalPengecekan: Date | null
    keterangan: string | null
    kategoriId: number | null
    jalurId: number | null
  }

  export type RambuMaxAggregateOutputType = {
    id: number | null
    namaRambu: string | null
    sta: string | null
    latitude: number | null
    longitude: number | null
    jumlah: number | null
    tanggalPemasangan: Date | null
    tanggalPengecekan: Date | null
    keterangan: string | null
    kategoriId: number | null
    jalurId: number | null
  }

  export type RambuCountAggregateOutputType = {
    id: number
    namaRambu: number
    sta: number
    latitude: number
    longitude: number
    jumlah: number
    tanggalPemasangan: number
    tanggalPengecekan: number
    keterangan: number
    kategoriId: number
    jalurId: number
    _all: number
  }


  export type RambuAvgAggregateInputType = {
    id?: true
    latitude?: true
    longitude?: true
    jumlah?: true
    kategoriId?: true
    jalurId?: true
  }

  export type RambuSumAggregateInputType = {
    id?: true
    latitude?: true
    longitude?: true
    jumlah?: true
    kategoriId?: true
    jalurId?: true
  }

  export type RambuMinAggregateInputType = {
    id?: true
    namaRambu?: true
    sta?: true
    latitude?: true
    longitude?: true
    jumlah?: true
    tanggalPemasangan?: true
    tanggalPengecekan?: true
    keterangan?: true
    kategoriId?: true
    jalurId?: true
  }

  export type RambuMaxAggregateInputType = {
    id?: true
    namaRambu?: true
    sta?: true
    latitude?: true
    longitude?: true
    jumlah?: true
    tanggalPemasangan?: true
    tanggalPengecekan?: true
    keterangan?: true
    kategoriId?: true
    jalurId?: true
  }

  export type RambuCountAggregateInputType = {
    id?: true
    namaRambu?: true
    sta?: true
    latitude?: true
    longitude?: true
    jumlah?: true
    tanggalPemasangan?: true
    tanggalPengecekan?: true
    keterangan?: true
    kategoriId?: true
    jalurId?: true
    _all?: true
  }

  export type RambuAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Rambu to aggregate.
     */
    where?: RambuWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Rambus to fetch.
     */
    orderBy?: RambuOrderByWithRelationInput | RambuOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RambuWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Rambus from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Rambus.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Rambus
    **/
    _count?: true | RambuCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RambuAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RambuSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RambuMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RambuMaxAggregateInputType
  }

  export type GetRambuAggregateType<T extends RambuAggregateArgs> = {
        [P in keyof T & keyof AggregateRambu]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRambu[P]>
      : GetScalarType<T[P], AggregateRambu[P]>
  }




  export type RambuGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RambuWhereInput
    orderBy?: RambuOrderByWithAggregationInput | RambuOrderByWithAggregationInput[]
    by: RambuScalarFieldEnum[] | RambuScalarFieldEnum
    having?: RambuScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RambuCountAggregateInputType | true
    _avg?: RambuAvgAggregateInputType
    _sum?: RambuSumAggregateInputType
    _min?: RambuMinAggregateInputType
    _max?: RambuMaxAggregateInputType
  }

  export type RambuGroupByOutputType = {
    id: number
    namaRambu: string
    sta: string | null
    latitude: number | null
    longitude: number | null
    jumlah: number | null
    tanggalPemasangan: Date | null
    tanggalPengecekan: Date | null
    keterangan: string | null
    kategoriId: number
    jalurId: number
    _count: RambuCountAggregateOutputType | null
    _avg: RambuAvgAggregateOutputType | null
    _sum: RambuSumAggregateOutputType | null
    _min: RambuMinAggregateOutputType | null
    _max: RambuMaxAggregateOutputType | null
  }

  type GetRambuGroupByPayload<T extends RambuGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RambuGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RambuGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RambuGroupByOutputType[P]>
            : GetScalarType<T[P], RambuGroupByOutputType[P]>
        }
      >
    >


  export type RambuSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    namaRambu?: boolean
    sta?: boolean
    latitude?: boolean
    longitude?: boolean
    jumlah?: boolean
    tanggalPemasangan?: boolean
    tanggalPengecekan?: boolean
    keterangan?: boolean
    kategoriId?: boolean
    jalurId?: boolean
    kategori?: boolean | RambuKategoriDefaultArgs<ExtArgs>
    jalur?: boolean | JalurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["rambu"]>



  export type RambuSelectScalar = {
    id?: boolean
    namaRambu?: boolean
    sta?: boolean
    latitude?: boolean
    longitude?: boolean
    jumlah?: boolean
    tanggalPemasangan?: boolean
    tanggalPengecekan?: boolean
    keterangan?: boolean
    kategoriId?: boolean
    jalurId?: boolean
  }

  export type RambuOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "namaRambu" | "sta" | "latitude" | "longitude" | "jumlah" | "tanggalPemasangan" | "tanggalPengecekan" | "keterangan" | "kategoriId" | "jalurId", ExtArgs["result"]["rambu"]>
  export type RambuInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    kategori?: boolean | RambuKategoriDefaultArgs<ExtArgs>
    jalur?: boolean | JalurDefaultArgs<ExtArgs>
  }

  export type $RambuPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Rambu"
    objects: {
      kategori: Prisma.$RambuKategoriPayload<ExtArgs>
      jalur: Prisma.$JalurPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      namaRambu: string
      sta: string | null
      latitude: number | null
      longitude: number | null
      jumlah: number | null
      tanggalPemasangan: Date | null
      tanggalPengecekan: Date | null
      keterangan: string | null
      kategoriId: number
      jalurId: number
    }, ExtArgs["result"]["rambu"]>
    composites: {}
  }

  type RambuGetPayload<S extends boolean | null | undefined | RambuDefaultArgs> = $Result.GetResult<Prisma.$RambuPayload, S>

  type RambuCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RambuFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RambuCountAggregateInputType | true
    }

  export interface RambuDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Rambu'], meta: { name: 'Rambu' } }
    /**
     * Find zero or one Rambu that matches the filter.
     * @param {RambuFindUniqueArgs} args - Arguments to find a Rambu
     * @example
     * // Get one Rambu
     * const rambu = await prisma.rambu.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RambuFindUniqueArgs>(args: SelectSubset<T, RambuFindUniqueArgs<ExtArgs>>): Prisma__RambuClient<$Result.GetResult<Prisma.$RambuPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Rambu that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RambuFindUniqueOrThrowArgs} args - Arguments to find a Rambu
     * @example
     * // Get one Rambu
     * const rambu = await prisma.rambu.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RambuFindUniqueOrThrowArgs>(args: SelectSubset<T, RambuFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RambuClient<$Result.GetResult<Prisma.$RambuPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Rambu that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RambuFindFirstArgs} args - Arguments to find a Rambu
     * @example
     * // Get one Rambu
     * const rambu = await prisma.rambu.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RambuFindFirstArgs>(args?: SelectSubset<T, RambuFindFirstArgs<ExtArgs>>): Prisma__RambuClient<$Result.GetResult<Prisma.$RambuPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Rambu that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RambuFindFirstOrThrowArgs} args - Arguments to find a Rambu
     * @example
     * // Get one Rambu
     * const rambu = await prisma.rambu.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RambuFindFirstOrThrowArgs>(args?: SelectSubset<T, RambuFindFirstOrThrowArgs<ExtArgs>>): Prisma__RambuClient<$Result.GetResult<Prisma.$RambuPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Rambus that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RambuFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Rambus
     * const rambus = await prisma.rambu.findMany()
     * 
     * // Get first 10 Rambus
     * const rambus = await prisma.rambu.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const rambuWithIdOnly = await prisma.rambu.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RambuFindManyArgs>(args?: SelectSubset<T, RambuFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RambuPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Rambu.
     * @param {RambuCreateArgs} args - Arguments to create a Rambu.
     * @example
     * // Create one Rambu
     * const Rambu = await prisma.rambu.create({
     *   data: {
     *     // ... data to create a Rambu
     *   }
     * })
     * 
     */
    create<T extends RambuCreateArgs>(args: SelectSubset<T, RambuCreateArgs<ExtArgs>>): Prisma__RambuClient<$Result.GetResult<Prisma.$RambuPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Rambus.
     * @param {RambuCreateManyArgs} args - Arguments to create many Rambus.
     * @example
     * // Create many Rambus
     * const rambu = await prisma.rambu.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RambuCreateManyArgs>(args?: SelectSubset<T, RambuCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Rambu.
     * @param {RambuDeleteArgs} args - Arguments to delete one Rambu.
     * @example
     * // Delete one Rambu
     * const Rambu = await prisma.rambu.delete({
     *   where: {
     *     // ... filter to delete one Rambu
     *   }
     * })
     * 
     */
    delete<T extends RambuDeleteArgs>(args: SelectSubset<T, RambuDeleteArgs<ExtArgs>>): Prisma__RambuClient<$Result.GetResult<Prisma.$RambuPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Rambu.
     * @param {RambuUpdateArgs} args - Arguments to update one Rambu.
     * @example
     * // Update one Rambu
     * const rambu = await prisma.rambu.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RambuUpdateArgs>(args: SelectSubset<T, RambuUpdateArgs<ExtArgs>>): Prisma__RambuClient<$Result.GetResult<Prisma.$RambuPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Rambus.
     * @param {RambuDeleteManyArgs} args - Arguments to filter Rambus to delete.
     * @example
     * // Delete a few Rambus
     * const { count } = await prisma.rambu.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RambuDeleteManyArgs>(args?: SelectSubset<T, RambuDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Rambus.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RambuUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Rambus
     * const rambu = await prisma.rambu.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RambuUpdateManyArgs>(args: SelectSubset<T, RambuUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Rambu.
     * @param {RambuUpsertArgs} args - Arguments to update or create a Rambu.
     * @example
     * // Update or create a Rambu
     * const rambu = await prisma.rambu.upsert({
     *   create: {
     *     // ... data to create a Rambu
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Rambu we want to update
     *   }
     * })
     */
    upsert<T extends RambuUpsertArgs>(args: SelectSubset<T, RambuUpsertArgs<ExtArgs>>): Prisma__RambuClient<$Result.GetResult<Prisma.$RambuPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Rambus.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RambuCountArgs} args - Arguments to filter Rambus to count.
     * @example
     * // Count the number of Rambus
     * const count = await prisma.rambu.count({
     *   where: {
     *     // ... the filter for the Rambus we want to count
     *   }
     * })
    **/
    count<T extends RambuCountArgs>(
      args?: Subset<T, RambuCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RambuCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Rambu.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RambuAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends RambuAggregateArgs>(args: Subset<T, RambuAggregateArgs>): Prisma.PrismaPromise<GetRambuAggregateType<T>>

    /**
     * Group by Rambu.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RambuGroupByArgs} args - Group by arguments.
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
      T extends RambuGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RambuGroupByArgs['orderBy'] }
        : { orderBy?: RambuGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, RambuGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRambuGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Rambu model
   */
  readonly fields: RambuFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Rambu.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RambuClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    kategori<T extends RambuKategoriDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RambuKategoriDefaultArgs<ExtArgs>>): Prisma__RambuKategoriClient<$Result.GetResult<Prisma.$RambuKategoriPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    jalur<T extends JalurDefaultArgs<ExtArgs> = {}>(args?: Subset<T, JalurDefaultArgs<ExtArgs>>): Prisma__JalurClient<$Result.GetResult<Prisma.$JalurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the Rambu model
   */
  interface RambuFieldRefs {
    readonly id: FieldRef<"Rambu", 'Int'>
    readonly namaRambu: FieldRef<"Rambu", 'String'>
    readonly sta: FieldRef<"Rambu", 'String'>
    readonly latitude: FieldRef<"Rambu", 'Float'>
    readonly longitude: FieldRef<"Rambu", 'Float'>
    readonly jumlah: FieldRef<"Rambu", 'Int'>
    readonly tanggalPemasangan: FieldRef<"Rambu", 'DateTime'>
    readonly tanggalPengecekan: FieldRef<"Rambu", 'DateTime'>
    readonly keterangan: FieldRef<"Rambu", 'String'>
    readonly kategoriId: FieldRef<"Rambu", 'Int'>
    readonly jalurId: FieldRef<"Rambu", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Rambu findUnique
   */
  export type RambuFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rambu
     */
    select?: RambuSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rambu
     */
    omit?: RambuOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RambuInclude<ExtArgs> | null
    /**
     * Filter, which Rambu to fetch.
     */
    where: RambuWhereUniqueInput
  }

  /**
   * Rambu findUniqueOrThrow
   */
  export type RambuFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rambu
     */
    select?: RambuSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rambu
     */
    omit?: RambuOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RambuInclude<ExtArgs> | null
    /**
     * Filter, which Rambu to fetch.
     */
    where: RambuWhereUniqueInput
  }

  /**
   * Rambu findFirst
   */
  export type RambuFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rambu
     */
    select?: RambuSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rambu
     */
    omit?: RambuOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RambuInclude<ExtArgs> | null
    /**
     * Filter, which Rambu to fetch.
     */
    where?: RambuWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Rambus to fetch.
     */
    orderBy?: RambuOrderByWithRelationInput | RambuOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Rambus.
     */
    cursor?: RambuWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Rambus from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Rambus.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Rambus.
     */
    distinct?: RambuScalarFieldEnum | RambuScalarFieldEnum[]
  }

  /**
   * Rambu findFirstOrThrow
   */
  export type RambuFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rambu
     */
    select?: RambuSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rambu
     */
    omit?: RambuOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RambuInclude<ExtArgs> | null
    /**
     * Filter, which Rambu to fetch.
     */
    where?: RambuWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Rambus to fetch.
     */
    orderBy?: RambuOrderByWithRelationInput | RambuOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Rambus.
     */
    cursor?: RambuWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Rambus from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Rambus.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Rambus.
     */
    distinct?: RambuScalarFieldEnum | RambuScalarFieldEnum[]
  }

  /**
   * Rambu findMany
   */
  export type RambuFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rambu
     */
    select?: RambuSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rambu
     */
    omit?: RambuOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RambuInclude<ExtArgs> | null
    /**
     * Filter, which Rambus to fetch.
     */
    where?: RambuWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Rambus to fetch.
     */
    orderBy?: RambuOrderByWithRelationInput | RambuOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Rambus.
     */
    cursor?: RambuWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Rambus from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Rambus.
     */
    skip?: number
    distinct?: RambuScalarFieldEnum | RambuScalarFieldEnum[]
  }

  /**
   * Rambu create
   */
  export type RambuCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rambu
     */
    select?: RambuSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rambu
     */
    omit?: RambuOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RambuInclude<ExtArgs> | null
    /**
     * The data needed to create a Rambu.
     */
    data: XOR<RambuCreateInput, RambuUncheckedCreateInput>
  }

  /**
   * Rambu createMany
   */
  export type RambuCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Rambus.
     */
    data: RambuCreateManyInput | RambuCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Rambu update
   */
  export type RambuUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rambu
     */
    select?: RambuSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rambu
     */
    omit?: RambuOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RambuInclude<ExtArgs> | null
    /**
     * The data needed to update a Rambu.
     */
    data: XOR<RambuUpdateInput, RambuUncheckedUpdateInput>
    /**
     * Choose, which Rambu to update.
     */
    where: RambuWhereUniqueInput
  }

  /**
   * Rambu updateMany
   */
  export type RambuUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Rambus.
     */
    data: XOR<RambuUpdateManyMutationInput, RambuUncheckedUpdateManyInput>
    /**
     * Filter which Rambus to update
     */
    where?: RambuWhereInput
    /**
     * Limit how many Rambus to update.
     */
    limit?: number
  }

  /**
   * Rambu upsert
   */
  export type RambuUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rambu
     */
    select?: RambuSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rambu
     */
    omit?: RambuOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RambuInclude<ExtArgs> | null
    /**
     * The filter to search for the Rambu to update in case it exists.
     */
    where: RambuWhereUniqueInput
    /**
     * In case the Rambu found by the `where` argument doesn't exist, create a new Rambu with this data.
     */
    create: XOR<RambuCreateInput, RambuUncheckedCreateInput>
    /**
     * In case the Rambu was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RambuUpdateInput, RambuUncheckedUpdateInput>
  }

  /**
   * Rambu delete
   */
  export type RambuDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rambu
     */
    select?: RambuSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rambu
     */
    omit?: RambuOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RambuInclude<ExtArgs> | null
    /**
     * Filter which Rambu to delete.
     */
    where: RambuWhereUniqueInput
  }

  /**
   * Rambu deleteMany
   */
  export type RambuDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Rambus to delete
     */
    where?: RambuWhereInput
    /**
     * Limit how many Rambus to delete.
     */
    limit?: number
  }

  /**
   * Rambu without action
   */
  export type RambuDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rambu
     */
    select?: RambuSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rambu
     */
    omit?: RambuOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RambuInclude<ExtArgs> | null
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


  export const UserScalarFieldEnum: {
    id: 'id',
    email: 'email',
    name: 'name',
    password: 'password',
    role: 'role',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const RambuKategoriScalarFieldEnum: {
    id: 'id',
    nama: 'nama',
    keterangan: 'keterangan'
  };

  export type RambuKategoriScalarFieldEnum = (typeof RambuKategoriScalarFieldEnum)[keyof typeof RambuKategoriScalarFieldEnum]


  export const JalurScalarFieldEnum: {
    id: 'id',
    kodeJalur: 'kodeJalur',
    arah: 'arah'
  };

  export type JalurScalarFieldEnum = (typeof JalurScalarFieldEnum)[keyof typeof JalurScalarFieldEnum]


  export const RambuScalarFieldEnum: {
    id: 'id',
    namaRambu: 'namaRambu',
    sta: 'sta',
    latitude: 'latitude',
    longitude: 'longitude',
    jumlah: 'jumlah',
    tanggalPemasangan: 'tanggalPemasangan',
    tanggalPengecekan: 'tanggalPengecekan',
    keterangan: 'keterangan',
    kategoriId: 'kategoriId',
    jalurId: 'jalurId'
  };

  export type RambuScalarFieldEnum = (typeof RambuScalarFieldEnum)[keyof typeof RambuScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const UserOrderByRelevanceFieldEnum: {
    email: 'email',
    name: 'name',
    password: 'password'
  };

  export type UserOrderByRelevanceFieldEnum = (typeof UserOrderByRelevanceFieldEnum)[keyof typeof UserOrderByRelevanceFieldEnum]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const RambuKategoriOrderByRelevanceFieldEnum: {
    nama: 'nama',
    keterangan: 'keterangan'
  };

  export type RambuKategoriOrderByRelevanceFieldEnum = (typeof RambuKategoriOrderByRelevanceFieldEnum)[keyof typeof RambuKategoriOrderByRelevanceFieldEnum]


  export const JalurOrderByRelevanceFieldEnum: {
    kodeJalur: 'kodeJalur',
    arah: 'arah'
  };

  export type JalurOrderByRelevanceFieldEnum = (typeof JalurOrderByRelevanceFieldEnum)[keyof typeof JalurOrderByRelevanceFieldEnum]


  export const RambuOrderByRelevanceFieldEnum: {
    namaRambu: 'namaRambu',
    sta: 'sta',
    keterangan: 'keterangan'
  };

  export type RambuOrderByRelevanceFieldEnum = (typeof RambuOrderByRelevanceFieldEnum)[keyof typeof RambuOrderByRelevanceFieldEnum]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'Role'
   */
  export type EnumRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Role'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: IntFilter<"User"> | number
    email?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    role?: EnumRoleFilter<"User"> | $Enums.Role
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrder
    password?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _relevance?: UserOrderByRelevanceInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    name?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    role?: EnumRoleFilter<"User"> | $Enums.Role
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrder
    password?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _avg?: UserAvgOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
    _sum?: UserSumOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"User"> | number
    email?: StringWithAggregatesFilter<"User"> | string
    name?: StringWithAggregatesFilter<"User"> | string
    password?: StringWithAggregatesFilter<"User"> | string
    role?: EnumRoleWithAggregatesFilter<"User"> | $Enums.Role
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type RambuKategoriWhereInput = {
    AND?: RambuKategoriWhereInput | RambuKategoriWhereInput[]
    OR?: RambuKategoriWhereInput[]
    NOT?: RambuKategoriWhereInput | RambuKategoriWhereInput[]
    id?: IntFilter<"RambuKategori"> | number
    nama?: StringFilter<"RambuKategori"> | string
    keterangan?: StringNullableFilter<"RambuKategori"> | string | null
    rambus?: RambuListRelationFilter
  }

  export type RambuKategoriOrderByWithRelationInput = {
    id?: SortOrder
    nama?: SortOrder
    keterangan?: SortOrderInput | SortOrder
    rambus?: RambuOrderByRelationAggregateInput
    _relevance?: RambuKategoriOrderByRelevanceInput
  }

  export type RambuKategoriWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: RambuKategoriWhereInput | RambuKategoriWhereInput[]
    OR?: RambuKategoriWhereInput[]
    NOT?: RambuKategoriWhereInput | RambuKategoriWhereInput[]
    nama?: StringFilter<"RambuKategori"> | string
    keterangan?: StringNullableFilter<"RambuKategori"> | string | null
    rambus?: RambuListRelationFilter
  }, "id">

  export type RambuKategoriOrderByWithAggregationInput = {
    id?: SortOrder
    nama?: SortOrder
    keterangan?: SortOrderInput | SortOrder
    _count?: RambuKategoriCountOrderByAggregateInput
    _avg?: RambuKategoriAvgOrderByAggregateInput
    _max?: RambuKategoriMaxOrderByAggregateInput
    _min?: RambuKategoriMinOrderByAggregateInput
    _sum?: RambuKategoriSumOrderByAggregateInput
  }

  export type RambuKategoriScalarWhereWithAggregatesInput = {
    AND?: RambuKategoriScalarWhereWithAggregatesInput | RambuKategoriScalarWhereWithAggregatesInput[]
    OR?: RambuKategoriScalarWhereWithAggregatesInput[]
    NOT?: RambuKategoriScalarWhereWithAggregatesInput | RambuKategoriScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"RambuKategori"> | number
    nama?: StringWithAggregatesFilter<"RambuKategori"> | string
    keterangan?: StringNullableWithAggregatesFilter<"RambuKategori"> | string | null
  }

  export type JalurWhereInput = {
    AND?: JalurWhereInput | JalurWhereInput[]
    OR?: JalurWhereInput[]
    NOT?: JalurWhereInput | JalurWhereInput[]
    id?: IntFilter<"Jalur"> | number
    kodeJalur?: StringFilter<"Jalur"> | string
    arah?: StringFilter<"Jalur"> | string
    rambus?: RambuListRelationFilter
  }

  export type JalurOrderByWithRelationInput = {
    id?: SortOrder
    kodeJalur?: SortOrder
    arah?: SortOrder
    rambus?: RambuOrderByRelationAggregateInput
    _relevance?: JalurOrderByRelevanceInput
  }

  export type JalurWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: JalurWhereInput | JalurWhereInput[]
    OR?: JalurWhereInput[]
    NOT?: JalurWhereInput | JalurWhereInput[]
    kodeJalur?: StringFilter<"Jalur"> | string
    arah?: StringFilter<"Jalur"> | string
    rambus?: RambuListRelationFilter
  }, "id">

  export type JalurOrderByWithAggregationInput = {
    id?: SortOrder
    kodeJalur?: SortOrder
    arah?: SortOrder
    _count?: JalurCountOrderByAggregateInput
    _avg?: JalurAvgOrderByAggregateInput
    _max?: JalurMaxOrderByAggregateInput
    _min?: JalurMinOrderByAggregateInput
    _sum?: JalurSumOrderByAggregateInput
  }

  export type JalurScalarWhereWithAggregatesInput = {
    AND?: JalurScalarWhereWithAggregatesInput | JalurScalarWhereWithAggregatesInput[]
    OR?: JalurScalarWhereWithAggregatesInput[]
    NOT?: JalurScalarWhereWithAggregatesInput | JalurScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Jalur"> | number
    kodeJalur?: StringWithAggregatesFilter<"Jalur"> | string
    arah?: StringWithAggregatesFilter<"Jalur"> | string
  }

  export type RambuWhereInput = {
    AND?: RambuWhereInput | RambuWhereInput[]
    OR?: RambuWhereInput[]
    NOT?: RambuWhereInput | RambuWhereInput[]
    id?: IntFilter<"Rambu"> | number
    namaRambu?: StringFilter<"Rambu"> | string
    sta?: StringNullableFilter<"Rambu"> | string | null
    latitude?: FloatNullableFilter<"Rambu"> | number | null
    longitude?: FloatNullableFilter<"Rambu"> | number | null
    jumlah?: IntNullableFilter<"Rambu"> | number | null
    tanggalPemasangan?: DateTimeNullableFilter<"Rambu"> | Date | string | null
    tanggalPengecekan?: DateTimeNullableFilter<"Rambu"> | Date | string | null
    keterangan?: StringNullableFilter<"Rambu"> | string | null
    kategoriId?: IntFilter<"Rambu"> | number
    jalurId?: IntFilter<"Rambu"> | number
    kategori?: XOR<RambuKategoriScalarRelationFilter, RambuKategoriWhereInput>
    jalur?: XOR<JalurScalarRelationFilter, JalurWhereInput>
  }

  export type RambuOrderByWithRelationInput = {
    id?: SortOrder
    namaRambu?: SortOrder
    sta?: SortOrderInput | SortOrder
    latitude?: SortOrderInput | SortOrder
    longitude?: SortOrderInput | SortOrder
    jumlah?: SortOrderInput | SortOrder
    tanggalPemasangan?: SortOrderInput | SortOrder
    tanggalPengecekan?: SortOrderInput | SortOrder
    keterangan?: SortOrderInput | SortOrder
    kategoriId?: SortOrder
    jalurId?: SortOrder
    kategori?: RambuKategoriOrderByWithRelationInput
    jalur?: JalurOrderByWithRelationInput
    _relevance?: RambuOrderByRelevanceInput
  }

  export type RambuWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: RambuWhereInput | RambuWhereInput[]
    OR?: RambuWhereInput[]
    NOT?: RambuWhereInput | RambuWhereInput[]
    namaRambu?: StringFilter<"Rambu"> | string
    sta?: StringNullableFilter<"Rambu"> | string | null
    latitude?: FloatNullableFilter<"Rambu"> | number | null
    longitude?: FloatNullableFilter<"Rambu"> | number | null
    jumlah?: IntNullableFilter<"Rambu"> | number | null
    tanggalPemasangan?: DateTimeNullableFilter<"Rambu"> | Date | string | null
    tanggalPengecekan?: DateTimeNullableFilter<"Rambu"> | Date | string | null
    keterangan?: StringNullableFilter<"Rambu"> | string | null
    kategoriId?: IntFilter<"Rambu"> | number
    jalurId?: IntFilter<"Rambu"> | number
    kategori?: XOR<RambuKategoriScalarRelationFilter, RambuKategoriWhereInput>
    jalur?: XOR<JalurScalarRelationFilter, JalurWhereInput>
  }, "id">

  export type RambuOrderByWithAggregationInput = {
    id?: SortOrder
    namaRambu?: SortOrder
    sta?: SortOrderInput | SortOrder
    latitude?: SortOrderInput | SortOrder
    longitude?: SortOrderInput | SortOrder
    jumlah?: SortOrderInput | SortOrder
    tanggalPemasangan?: SortOrderInput | SortOrder
    tanggalPengecekan?: SortOrderInput | SortOrder
    keterangan?: SortOrderInput | SortOrder
    kategoriId?: SortOrder
    jalurId?: SortOrder
    _count?: RambuCountOrderByAggregateInput
    _avg?: RambuAvgOrderByAggregateInput
    _max?: RambuMaxOrderByAggregateInput
    _min?: RambuMinOrderByAggregateInput
    _sum?: RambuSumOrderByAggregateInput
  }

  export type RambuScalarWhereWithAggregatesInput = {
    AND?: RambuScalarWhereWithAggregatesInput | RambuScalarWhereWithAggregatesInput[]
    OR?: RambuScalarWhereWithAggregatesInput[]
    NOT?: RambuScalarWhereWithAggregatesInput | RambuScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Rambu"> | number
    namaRambu?: StringWithAggregatesFilter<"Rambu"> | string
    sta?: StringNullableWithAggregatesFilter<"Rambu"> | string | null
    latitude?: FloatNullableWithAggregatesFilter<"Rambu"> | number | null
    longitude?: FloatNullableWithAggregatesFilter<"Rambu"> | number | null
    jumlah?: IntNullableWithAggregatesFilter<"Rambu"> | number | null
    tanggalPemasangan?: DateTimeNullableWithAggregatesFilter<"Rambu"> | Date | string | null
    tanggalPengecekan?: DateTimeNullableWithAggregatesFilter<"Rambu"> | Date | string | null
    keterangan?: StringNullableWithAggregatesFilter<"Rambu"> | string | null
    kategoriId?: IntWithAggregatesFilter<"Rambu"> | number
    jalurId?: IntWithAggregatesFilter<"Rambu"> | number
  }

  export type UserCreateInput = {
    email: string
    name: string
    password: string
    role?: $Enums.Role
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUncheckedCreateInput = {
    id?: number
    email: string
    name: string
    password: string
    role?: $Enums.Role
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateInput = {
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateManyInput = {
    id?: number
    email: string
    name: string
    password: string
    role?: $Enums.Role
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RambuKategoriCreateInput = {
    nama: string
    keterangan?: string | null
    rambus?: RambuCreateNestedManyWithoutKategoriInput
  }

  export type RambuKategoriUncheckedCreateInput = {
    id?: number
    nama: string
    keterangan?: string | null
    rambus?: RambuUncheckedCreateNestedManyWithoutKategoriInput
  }

  export type RambuKategoriUpdateInput = {
    nama?: StringFieldUpdateOperationsInput | string
    keterangan?: NullableStringFieldUpdateOperationsInput | string | null
    rambus?: RambuUpdateManyWithoutKategoriNestedInput
  }

  export type RambuKategoriUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nama?: StringFieldUpdateOperationsInput | string
    keterangan?: NullableStringFieldUpdateOperationsInput | string | null
    rambus?: RambuUncheckedUpdateManyWithoutKategoriNestedInput
  }

  export type RambuKategoriCreateManyInput = {
    id?: number
    nama: string
    keterangan?: string | null
  }

  export type RambuKategoriUpdateManyMutationInput = {
    nama?: StringFieldUpdateOperationsInput | string
    keterangan?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type RambuKategoriUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    nama?: StringFieldUpdateOperationsInput | string
    keterangan?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type JalurCreateInput = {
    kodeJalur: string
    arah: string
    rambus?: RambuCreateNestedManyWithoutJalurInput
  }

  export type JalurUncheckedCreateInput = {
    id?: number
    kodeJalur: string
    arah: string
    rambus?: RambuUncheckedCreateNestedManyWithoutJalurInput
  }

  export type JalurUpdateInput = {
    kodeJalur?: StringFieldUpdateOperationsInput | string
    arah?: StringFieldUpdateOperationsInput | string
    rambus?: RambuUpdateManyWithoutJalurNestedInput
  }

  export type JalurUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    kodeJalur?: StringFieldUpdateOperationsInput | string
    arah?: StringFieldUpdateOperationsInput | string
    rambus?: RambuUncheckedUpdateManyWithoutJalurNestedInput
  }

  export type JalurCreateManyInput = {
    id?: number
    kodeJalur: string
    arah: string
  }

  export type JalurUpdateManyMutationInput = {
    kodeJalur?: StringFieldUpdateOperationsInput | string
    arah?: StringFieldUpdateOperationsInput | string
  }

  export type JalurUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    kodeJalur?: StringFieldUpdateOperationsInput | string
    arah?: StringFieldUpdateOperationsInput | string
  }

  export type RambuCreateInput = {
    namaRambu: string
    sta?: string | null
    latitude?: number | null
    longitude?: number | null
    jumlah?: number | null
    tanggalPemasangan?: Date | string | null
    tanggalPengecekan?: Date | string | null
    keterangan?: string | null
    kategori: RambuKategoriCreateNestedOneWithoutRambusInput
    jalur: JalurCreateNestedOneWithoutRambusInput
  }

  export type RambuUncheckedCreateInput = {
    id?: number
    namaRambu: string
    sta?: string | null
    latitude?: number | null
    longitude?: number | null
    jumlah?: number | null
    tanggalPemasangan?: Date | string | null
    tanggalPengecekan?: Date | string | null
    keterangan?: string | null
    kategoriId: number
    jalurId: number
  }

  export type RambuUpdateInput = {
    namaRambu?: StringFieldUpdateOperationsInput | string
    sta?: NullableStringFieldUpdateOperationsInput | string | null
    latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    jumlah?: NullableIntFieldUpdateOperationsInput | number | null
    tanggalPemasangan?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tanggalPengecekan?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    keterangan?: NullableStringFieldUpdateOperationsInput | string | null
    kategori?: RambuKategoriUpdateOneRequiredWithoutRambusNestedInput
    jalur?: JalurUpdateOneRequiredWithoutRambusNestedInput
  }

  export type RambuUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    namaRambu?: StringFieldUpdateOperationsInput | string
    sta?: NullableStringFieldUpdateOperationsInput | string | null
    latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    jumlah?: NullableIntFieldUpdateOperationsInput | number | null
    tanggalPemasangan?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tanggalPengecekan?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    keterangan?: NullableStringFieldUpdateOperationsInput | string | null
    kategoriId?: IntFieldUpdateOperationsInput | number
    jalurId?: IntFieldUpdateOperationsInput | number
  }

  export type RambuCreateManyInput = {
    id?: number
    namaRambu: string
    sta?: string | null
    latitude?: number | null
    longitude?: number | null
    jumlah?: number | null
    tanggalPemasangan?: Date | string | null
    tanggalPengecekan?: Date | string | null
    keterangan?: string | null
    kategoriId: number
    jalurId: number
  }

  export type RambuUpdateManyMutationInput = {
    namaRambu?: StringFieldUpdateOperationsInput | string
    sta?: NullableStringFieldUpdateOperationsInput | string | null
    latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    jumlah?: NullableIntFieldUpdateOperationsInput | number | null
    tanggalPemasangan?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tanggalPengecekan?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    keterangan?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type RambuUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    namaRambu?: StringFieldUpdateOperationsInput | string
    sta?: NullableStringFieldUpdateOperationsInput | string | null
    latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    jumlah?: NullableIntFieldUpdateOperationsInput | number | null
    tanggalPemasangan?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tanggalPengecekan?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    keterangan?: NullableStringFieldUpdateOperationsInput | string | null
    kategoriId?: IntFieldUpdateOperationsInput | number
    jalurId?: IntFieldUpdateOperationsInput | number
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type EnumRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[]
    notIn?: $Enums.Role[]
    not?: NestedEnumRoleFilter<$PrismaModel> | $Enums.Role
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type UserOrderByRelevanceInput = {
    fields: UserOrderByRelevanceFieldEnum | UserOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrder
    password?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrder
    password?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrder
    password?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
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

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type EnumRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[]
    notIn?: $Enums.Role[]
    not?: NestedEnumRoleWithAggregatesFilter<$PrismaModel> | $Enums.Role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleFilter<$PrismaModel>
    _max?: NestedEnumRoleFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type RambuListRelationFilter = {
    every?: RambuWhereInput
    some?: RambuWhereInput
    none?: RambuWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type RambuOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RambuKategoriOrderByRelevanceInput = {
    fields: RambuKategoriOrderByRelevanceFieldEnum | RambuKategoriOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type RambuKategoriCountOrderByAggregateInput = {
    id?: SortOrder
    nama?: SortOrder
    keterangan?: SortOrder
  }

  export type RambuKategoriAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type RambuKategoriMaxOrderByAggregateInput = {
    id?: SortOrder
    nama?: SortOrder
    keterangan?: SortOrder
  }

  export type RambuKategoriMinOrderByAggregateInput = {
    id?: SortOrder
    nama?: SortOrder
    keterangan?: SortOrder
  }

  export type RambuKategoriSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type JalurOrderByRelevanceInput = {
    fields: JalurOrderByRelevanceFieldEnum | JalurOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type JalurCountOrderByAggregateInput = {
    id?: SortOrder
    kodeJalur?: SortOrder
    arah?: SortOrder
  }

  export type JalurAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type JalurMaxOrderByAggregateInput = {
    id?: SortOrder
    kodeJalur?: SortOrder
    arah?: SortOrder
  }

  export type JalurMinOrderByAggregateInput = {
    id?: SortOrder
    kodeJalur?: SortOrder
    arah?: SortOrder
  }

  export type JalurSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type RambuKategoriScalarRelationFilter = {
    is?: RambuKategoriWhereInput
    isNot?: RambuKategoriWhereInput
  }

  export type JalurScalarRelationFilter = {
    is?: JalurWhereInput
    isNot?: JalurWhereInput
  }

  export type RambuOrderByRelevanceInput = {
    fields: RambuOrderByRelevanceFieldEnum | RambuOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type RambuCountOrderByAggregateInput = {
    id?: SortOrder
    namaRambu?: SortOrder
    sta?: SortOrder
    latitude?: SortOrder
    longitude?: SortOrder
    jumlah?: SortOrder
    tanggalPemasangan?: SortOrder
    tanggalPengecekan?: SortOrder
    keterangan?: SortOrder
    kategoriId?: SortOrder
    jalurId?: SortOrder
  }

  export type RambuAvgOrderByAggregateInput = {
    id?: SortOrder
    latitude?: SortOrder
    longitude?: SortOrder
    jumlah?: SortOrder
    kategoriId?: SortOrder
    jalurId?: SortOrder
  }

  export type RambuMaxOrderByAggregateInput = {
    id?: SortOrder
    namaRambu?: SortOrder
    sta?: SortOrder
    latitude?: SortOrder
    longitude?: SortOrder
    jumlah?: SortOrder
    tanggalPemasangan?: SortOrder
    tanggalPengecekan?: SortOrder
    keterangan?: SortOrder
    kategoriId?: SortOrder
    jalurId?: SortOrder
  }

  export type RambuMinOrderByAggregateInput = {
    id?: SortOrder
    namaRambu?: SortOrder
    sta?: SortOrder
    latitude?: SortOrder
    longitude?: SortOrder
    jumlah?: SortOrder
    tanggalPemasangan?: SortOrder
    tanggalPengecekan?: SortOrder
    keterangan?: SortOrder
    kategoriId?: SortOrder
    jalurId?: SortOrder
  }

  export type RambuSumOrderByAggregateInput = {
    id?: SortOrder
    latitude?: SortOrder
    longitude?: SortOrder
    jumlah?: SortOrder
    kategoriId?: SortOrder
    jalurId?: SortOrder
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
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

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type EnumRoleFieldUpdateOperationsInput = {
    set?: $Enums.Role
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type RambuCreateNestedManyWithoutKategoriInput = {
    create?: XOR<RambuCreateWithoutKategoriInput, RambuUncheckedCreateWithoutKategoriInput> | RambuCreateWithoutKategoriInput[] | RambuUncheckedCreateWithoutKategoriInput[]
    connectOrCreate?: RambuCreateOrConnectWithoutKategoriInput | RambuCreateOrConnectWithoutKategoriInput[]
    createMany?: RambuCreateManyKategoriInputEnvelope
    connect?: RambuWhereUniqueInput | RambuWhereUniqueInput[]
  }

  export type RambuUncheckedCreateNestedManyWithoutKategoriInput = {
    create?: XOR<RambuCreateWithoutKategoriInput, RambuUncheckedCreateWithoutKategoriInput> | RambuCreateWithoutKategoriInput[] | RambuUncheckedCreateWithoutKategoriInput[]
    connectOrCreate?: RambuCreateOrConnectWithoutKategoriInput | RambuCreateOrConnectWithoutKategoriInput[]
    createMany?: RambuCreateManyKategoriInputEnvelope
    connect?: RambuWhereUniqueInput | RambuWhereUniqueInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type RambuUpdateManyWithoutKategoriNestedInput = {
    create?: XOR<RambuCreateWithoutKategoriInput, RambuUncheckedCreateWithoutKategoriInput> | RambuCreateWithoutKategoriInput[] | RambuUncheckedCreateWithoutKategoriInput[]
    connectOrCreate?: RambuCreateOrConnectWithoutKategoriInput | RambuCreateOrConnectWithoutKategoriInput[]
    upsert?: RambuUpsertWithWhereUniqueWithoutKategoriInput | RambuUpsertWithWhereUniqueWithoutKategoriInput[]
    createMany?: RambuCreateManyKategoriInputEnvelope
    set?: RambuWhereUniqueInput | RambuWhereUniqueInput[]
    disconnect?: RambuWhereUniqueInput | RambuWhereUniqueInput[]
    delete?: RambuWhereUniqueInput | RambuWhereUniqueInput[]
    connect?: RambuWhereUniqueInput | RambuWhereUniqueInput[]
    update?: RambuUpdateWithWhereUniqueWithoutKategoriInput | RambuUpdateWithWhereUniqueWithoutKategoriInput[]
    updateMany?: RambuUpdateManyWithWhereWithoutKategoriInput | RambuUpdateManyWithWhereWithoutKategoriInput[]
    deleteMany?: RambuScalarWhereInput | RambuScalarWhereInput[]
  }

  export type RambuUncheckedUpdateManyWithoutKategoriNestedInput = {
    create?: XOR<RambuCreateWithoutKategoriInput, RambuUncheckedCreateWithoutKategoriInput> | RambuCreateWithoutKategoriInput[] | RambuUncheckedCreateWithoutKategoriInput[]
    connectOrCreate?: RambuCreateOrConnectWithoutKategoriInput | RambuCreateOrConnectWithoutKategoriInput[]
    upsert?: RambuUpsertWithWhereUniqueWithoutKategoriInput | RambuUpsertWithWhereUniqueWithoutKategoriInput[]
    createMany?: RambuCreateManyKategoriInputEnvelope
    set?: RambuWhereUniqueInput | RambuWhereUniqueInput[]
    disconnect?: RambuWhereUniqueInput | RambuWhereUniqueInput[]
    delete?: RambuWhereUniqueInput | RambuWhereUniqueInput[]
    connect?: RambuWhereUniqueInput | RambuWhereUniqueInput[]
    update?: RambuUpdateWithWhereUniqueWithoutKategoriInput | RambuUpdateWithWhereUniqueWithoutKategoriInput[]
    updateMany?: RambuUpdateManyWithWhereWithoutKategoriInput | RambuUpdateManyWithWhereWithoutKategoriInput[]
    deleteMany?: RambuScalarWhereInput | RambuScalarWhereInput[]
  }

  export type RambuCreateNestedManyWithoutJalurInput = {
    create?: XOR<RambuCreateWithoutJalurInput, RambuUncheckedCreateWithoutJalurInput> | RambuCreateWithoutJalurInput[] | RambuUncheckedCreateWithoutJalurInput[]
    connectOrCreate?: RambuCreateOrConnectWithoutJalurInput | RambuCreateOrConnectWithoutJalurInput[]
    createMany?: RambuCreateManyJalurInputEnvelope
    connect?: RambuWhereUniqueInput | RambuWhereUniqueInput[]
  }

  export type RambuUncheckedCreateNestedManyWithoutJalurInput = {
    create?: XOR<RambuCreateWithoutJalurInput, RambuUncheckedCreateWithoutJalurInput> | RambuCreateWithoutJalurInput[] | RambuUncheckedCreateWithoutJalurInput[]
    connectOrCreate?: RambuCreateOrConnectWithoutJalurInput | RambuCreateOrConnectWithoutJalurInput[]
    createMany?: RambuCreateManyJalurInputEnvelope
    connect?: RambuWhereUniqueInput | RambuWhereUniqueInput[]
  }

  export type RambuUpdateManyWithoutJalurNestedInput = {
    create?: XOR<RambuCreateWithoutJalurInput, RambuUncheckedCreateWithoutJalurInput> | RambuCreateWithoutJalurInput[] | RambuUncheckedCreateWithoutJalurInput[]
    connectOrCreate?: RambuCreateOrConnectWithoutJalurInput | RambuCreateOrConnectWithoutJalurInput[]
    upsert?: RambuUpsertWithWhereUniqueWithoutJalurInput | RambuUpsertWithWhereUniqueWithoutJalurInput[]
    createMany?: RambuCreateManyJalurInputEnvelope
    set?: RambuWhereUniqueInput | RambuWhereUniqueInput[]
    disconnect?: RambuWhereUniqueInput | RambuWhereUniqueInput[]
    delete?: RambuWhereUniqueInput | RambuWhereUniqueInput[]
    connect?: RambuWhereUniqueInput | RambuWhereUniqueInput[]
    update?: RambuUpdateWithWhereUniqueWithoutJalurInput | RambuUpdateWithWhereUniqueWithoutJalurInput[]
    updateMany?: RambuUpdateManyWithWhereWithoutJalurInput | RambuUpdateManyWithWhereWithoutJalurInput[]
    deleteMany?: RambuScalarWhereInput | RambuScalarWhereInput[]
  }

  export type RambuUncheckedUpdateManyWithoutJalurNestedInput = {
    create?: XOR<RambuCreateWithoutJalurInput, RambuUncheckedCreateWithoutJalurInput> | RambuCreateWithoutJalurInput[] | RambuUncheckedCreateWithoutJalurInput[]
    connectOrCreate?: RambuCreateOrConnectWithoutJalurInput | RambuCreateOrConnectWithoutJalurInput[]
    upsert?: RambuUpsertWithWhereUniqueWithoutJalurInput | RambuUpsertWithWhereUniqueWithoutJalurInput[]
    createMany?: RambuCreateManyJalurInputEnvelope
    set?: RambuWhereUniqueInput | RambuWhereUniqueInput[]
    disconnect?: RambuWhereUniqueInput | RambuWhereUniqueInput[]
    delete?: RambuWhereUniqueInput | RambuWhereUniqueInput[]
    connect?: RambuWhereUniqueInput | RambuWhereUniqueInput[]
    update?: RambuUpdateWithWhereUniqueWithoutJalurInput | RambuUpdateWithWhereUniqueWithoutJalurInput[]
    updateMany?: RambuUpdateManyWithWhereWithoutJalurInput | RambuUpdateManyWithWhereWithoutJalurInput[]
    deleteMany?: RambuScalarWhereInput | RambuScalarWhereInput[]
  }

  export type RambuKategoriCreateNestedOneWithoutRambusInput = {
    create?: XOR<RambuKategoriCreateWithoutRambusInput, RambuKategoriUncheckedCreateWithoutRambusInput>
    connectOrCreate?: RambuKategoriCreateOrConnectWithoutRambusInput
    connect?: RambuKategoriWhereUniqueInput
  }

  export type JalurCreateNestedOneWithoutRambusInput = {
    create?: XOR<JalurCreateWithoutRambusInput, JalurUncheckedCreateWithoutRambusInput>
    connectOrCreate?: JalurCreateOrConnectWithoutRambusInput
    connect?: JalurWhereUniqueInput
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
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

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type RambuKategoriUpdateOneRequiredWithoutRambusNestedInput = {
    create?: XOR<RambuKategoriCreateWithoutRambusInput, RambuKategoriUncheckedCreateWithoutRambusInput>
    connectOrCreate?: RambuKategoriCreateOrConnectWithoutRambusInput
    upsert?: RambuKategoriUpsertWithoutRambusInput
    connect?: RambuKategoriWhereUniqueInput
    update?: XOR<XOR<RambuKategoriUpdateToOneWithWhereWithoutRambusInput, RambuKategoriUpdateWithoutRambusInput>, RambuKategoriUncheckedUpdateWithoutRambusInput>
  }

  export type JalurUpdateOneRequiredWithoutRambusNestedInput = {
    create?: XOR<JalurCreateWithoutRambusInput, JalurUncheckedCreateWithoutRambusInput>
    connectOrCreate?: JalurCreateOrConnectWithoutRambusInput
    upsert?: JalurUpsertWithoutRambusInput
    connect?: JalurWhereUniqueInput
    update?: XOR<XOR<JalurUpdateToOneWithWhereWithoutRambusInput, JalurUpdateWithoutRambusInput>, JalurUncheckedUpdateWithoutRambusInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedEnumRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[]
    notIn?: $Enums.Role[]
    not?: NestedEnumRoleFilter<$PrismaModel> | $Enums.Role
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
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
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedEnumRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[]
    notIn?: $Enums.Role[]
    not?: NestedEnumRoleWithAggregatesFilter<$PrismaModel> | $Enums.Role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleFilter<$PrismaModel>
    _max?: NestedEnumRoleFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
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

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type RambuCreateWithoutKategoriInput = {
    namaRambu: string
    sta?: string | null
    latitude?: number | null
    longitude?: number | null
    jumlah?: number | null
    tanggalPemasangan?: Date | string | null
    tanggalPengecekan?: Date | string | null
    keterangan?: string | null
    jalur: JalurCreateNestedOneWithoutRambusInput
  }

  export type RambuUncheckedCreateWithoutKategoriInput = {
    id?: number
    namaRambu: string
    sta?: string | null
    latitude?: number | null
    longitude?: number | null
    jumlah?: number | null
    tanggalPemasangan?: Date | string | null
    tanggalPengecekan?: Date | string | null
    keterangan?: string | null
    jalurId: number
  }

  export type RambuCreateOrConnectWithoutKategoriInput = {
    where: RambuWhereUniqueInput
    create: XOR<RambuCreateWithoutKategoriInput, RambuUncheckedCreateWithoutKategoriInput>
  }

  export type RambuCreateManyKategoriInputEnvelope = {
    data: RambuCreateManyKategoriInput | RambuCreateManyKategoriInput[]
    skipDuplicates?: boolean
  }

  export type RambuUpsertWithWhereUniqueWithoutKategoriInput = {
    where: RambuWhereUniqueInput
    update: XOR<RambuUpdateWithoutKategoriInput, RambuUncheckedUpdateWithoutKategoriInput>
    create: XOR<RambuCreateWithoutKategoriInput, RambuUncheckedCreateWithoutKategoriInput>
  }

  export type RambuUpdateWithWhereUniqueWithoutKategoriInput = {
    where: RambuWhereUniqueInput
    data: XOR<RambuUpdateWithoutKategoriInput, RambuUncheckedUpdateWithoutKategoriInput>
  }

  export type RambuUpdateManyWithWhereWithoutKategoriInput = {
    where: RambuScalarWhereInput
    data: XOR<RambuUpdateManyMutationInput, RambuUncheckedUpdateManyWithoutKategoriInput>
  }

  export type RambuScalarWhereInput = {
    AND?: RambuScalarWhereInput | RambuScalarWhereInput[]
    OR?: RambuScalarWhereInput[]
    NOT?: RambuScalarWhereInput | RambuScalarWhereInput[]
    id?: IntFilter<"Rambu"> | number
    namaRambu?: StringFilter<"Rambu"> | string
    sta?: StringNullableFilter<"Rambu"> | string | null
    latitude?: FloatNullableFilter<"Rambu"> | number | null
    longitude?: FloatNullableFilter<"Rambu"> | number | null
    jumlah?: IntNullableFilter<"Rambu"> | number | null
    tanggalPemasangan?: DateTimeNullableFilter<"Rambu"> | Date | string | null
    tanggalPengecekan?: DateTimeNullableFilter<"Rambu"> | Date | string | null
    keterangan?: StringNullableFilter<"Rambu"> | string | null
    kategoriId?: IntFilter<"Rambu"> | number
    jalurId?: IntFilter<"Rambu"> | number
  }

  export type RambuCreateWithoutJalurInput = {
    namaRambu: string
    sta?: string | null
    latitude?: number | null
    longitude?: number | null
    jumlah?: number | null
    tanggalPemasangan?: Date | string | null
    tanggalPengecekan?: Date | string | null
    keterangan?: string | null
    kategori: RambuKategoriCreateNestedOneWithoutRambusInput
  }

  export type RambuUncheckedCreateWithoutJalurInput = {
    id?: number
    namaRambu: string
    sta?: string | null
    latitude?: number | null
    longitude?: number | null
    jumlah?: number | null
    tanggalPemasangan?: Date | string | null
    tanggalPengecekan?: Date | string | null
    keterangan?: string | null
    kategoriId: number
  }

  export type RambuCreateOrConnectWithoutJalurInput = {
    where: RambuWhereUniqueInput
    create: XOR<RambuCreateWithoutJalurInput, RambuUncheckedCreateWithoutJalurInput>
  }

  export type RambuCreateManyJalurInputEnvelope = {
    data: RambuCreateManyJalurInput | RambuCreateManyJalurInput[]
    skipDuplicates?: boolean
  }

  export type RambuUpsertWithWhereUniqueWithoutJalurInput = {
    where: RambuWhereUniqueInput
    update: XOR<RambuUpdateWithoutJalurInput, RambuUncheckedUpdateWithoutJalurInput>
    create: XOR<RambuCreateWithoutJalurInput, RambuUncheckedCreateWithoutJalurInput>
  }

  export type RambuUpdateWithWhereUniqueWithoutJalurInput = {
    where: RambuWhereUniqueInput
    data: XOR<RambuUpdateWithoutJalurInput, RambuUncheckedUpdateWithoutJalurInput>
  }

  export type RambuUpdateManyWithWhereWithoutJalurInput = {
    where: RambuScalarWhereInput
    data: XOR<RambuUpdateManyMutationInput, RambuUncheckedUpdateManyWithoutJalurInput>
  }

  export type RambuKategoriCreateWithoutRambusInput = {
    nama: string
    keterangan?: string | null
  }

  export type RambuKategoriUncheckedCreateWithoutRambusInput = {
    id?: number
    nama: string
    keterangan?: string | null
  }

  export type RambuKategoriCreateOrConnectWithoutRambusInput = {
    where: RambuKategoriWhereUniqueInput
    create: XOR<RambuKategoriCreateWithoutRambusInput, RambuKategoriUncheckedCreateWithoutRambusInput>
  }

  export type JalurCreateWithoutRambusInput = {
    kodeJalur: string
    arah: string
  }

  export type JalurUncheckedCreateWithoutRambusInput = {
    id?: number
    kodeJalur: string
    arah: string
  }

  export type JalurCreateOrConnectWithoutRambusInput = {
    where: JalurWhereUniqueInput
    create: XOR<JalurCreateWithoutRambusInput, JalurUncheckedCreateWithoutRambusInput>
  }

  export type RambuKategoriUpsertWithoutRambusInput = {
    update: XOR<RambuKategoriUpdateWithoutRambusInput, RambuKategoriUncheckedUpdateWithoutRambusInput>
    create: XOR<RambuKategoriCreateWithoutRambusInput, RambuKategoriUncheckedCreateWithoutRambusInput>
    where?: RambuKategoriWhereInput
  }

  export type RambuKategoriUpdateToOneWithWhereWithoutRambusInput = {
    where?: RambuKategoriWhereInput
    data: XOR<RambuKategoriUpdateWithoutRambusInput, RambuKategoriUncheckedUpdateWithoutRambusInput>
  }

  export type RambuKategoriUpdateWithoutRambusInput = {
    nama?: StringFieldUpdateOperationsInput | string
    keterangan?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type RambuKategoriUncheckedUpdateWithoutRambusInput = {
    id?: IntFieldUpdateOperationsInput | number
    nama?: StringFieldUpdateOperationsInput | string
    keterangan?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type JalurUpsertWithoutRambusInput = {
    update: XOR<JalurUpdateWithoutRambusInput, JalurUncheckedUpdateWithoutRambusInput>
    create: XOR<JalurCreateWithoutRambusInput, JalurUncheckedCreateWithoutRambusInput>
    where?: JalurWhereInput
  }

  export type JalurUpdateToOneWithWhereWithoutRambusInput = {
    where?: JalurWhereInput
    data: XOR<JalurUpdateWithoutRambusInput, JalurUncheckedUpdateWithoutRambusInput>
  }

  export type JalurUpdateWithoutRambusInput = {
    kodeJalur?: StringFieldUpdateOperationsInput | string
    arah?: StringFieldUpdateOperationsInput | string
  }

  export type JalurUncheckedUpdateWithoutRambusInput = {
    id?: IntFieldUpdateOperationsInput | number
    kodeJalur?: StringFieldUpdateOperationsInput | string
    arah?: StringFieldUpdateOperationsInput | string
  }

  export type RambuCreateManyKategoriInput = {
    id?: number
    namaRambu: string
    sta?: string | null
    latitude?: number | null
    longitude?: number | null
    jumlah?: number | null
    tanggalPemasangan?: Date | string | null
    tanggalPengecekan?: Date | string | null
    keterangan?: string | null
    jalurId: number
  }

  export type RambuUpdateWithoutKategoriInput = {
    namaRambu?: StringFieldUpdateOperationsInput | string
    sta?: NullableStringFieldUpdateOperationsInput | string | null
    latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    jumlah?: NullableIntFieldUpdateOperationsInput | number | null
    tanggalPemasangan?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tanggalPengecekan?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    keterangan?: NullableStringFieldUpdateOperationsInput | string | null
    jalur?: JalurUpdateOneRequiredWithoutRambusNestedInput
  }

  export type RambuUncheckedUpdateWithoutKategoriInput = {
    id?: IntFieldUpdateOperationsInput | number
    namaRambu?: StringFieldUpdateOperationsInput | string
    sta?: NullableStringFieldUpdateOperationsInput | string | null
    latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    jumlah?: NullableIntFieldUpdateOperationsInput | number | null
    tanggalPemasangan?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tanggalPengecekan?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    keterangan?: NullableStringFieldUpdateOperationsInput | string | null
    jalurId?: IntFieldUpdateOperationsInput | number
  }

  export type RambuUncheckedUpdateManyWithoutKategoriInput = {
    id?: IntFieldUpdateOperationsInput | number
    namaRambu?: StringFieldUpdateOperationsInput | string
    sta?: NullableStringFieldUpdateOperationsInput | string | null
    latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    jumlah?: NullableIntFieldUpdateOperationsInput | number | null
    tanggalPemasangan?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tanggalPengecekan?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    keterangan?: NullableStringFieldUpdateOperationsInput | string | null
    jalurId?: IntFieldUpdateOperationsInput | number
  }

  export type RambuCreateManyJalurInput = {
    id?: number
    namaRambu: string
    sta?: string | null
    latitude?: number | null
    longitude?: number | null
    jumlah?: number | null
    tanggalPemasangan?: Date | string | null
    tanggalPengecekan?: Date | string | null
    keterangan?: string | null
    kategoriId: number
  }

  export type RambuUpdateWithoutJalurInput = {
    namaRambu?: StringFieldUpdateOperationsInput | string
    sta?: NullableStringFieldUpdateOperationsInput | string | null
    latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    jumlah?: NullableIntFieldUpdateOperationsInput | number | null
    tanggalPemasangan?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tanggalPengecekan?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    keterangan?: NullableStringFieldUpdateOperationsInput | string | null
    kategori?: RambuKategoriUpdateOneRequiredWithoutRambusNestedInput
  }

  export type RambuUncheckedUpdateWithoutJalurInput = {
    id?: IntFieldUpdateOperationsInput | number
    namaRambu?: StringFieldUpdateOperationsInput | string
    sta?: NullableStringFieldUpdateOperationsInput | string | null
    latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    jumlah?: NullableIntFieldUpdateOperationsInput | number | null
    tanggalPemasangan?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tanggalPengecekan?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    keterangan?: NullableStringFieldUpdateOperationsInput | string | null
    kategoriId?: IntFieldUpdateOperationsInput | number
  }

  export type RambuUncheckedUpdateManyWithoutJalurInput = {
    id?: IntFieldUpdateOperationsInput | number
    namaRambu?: StringFieldUpdateOperationsInput | string
    sta?: NullableStringFieldUpdateOperationsInput | string | null
    latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    jumlah?: NullableIntFieldUpdateOperationsInput | number | null
    tanggalPemasangan?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tanggalPengecekan?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    keterangan?: NullableStringFieldUpdateOperationsInput | string | null
    kategoriId?: IntFieldUpdateOperationsInput | number
  }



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