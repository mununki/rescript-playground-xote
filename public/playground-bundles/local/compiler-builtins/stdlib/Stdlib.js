import { IntervalId as IntervalId$1, TimeoutId as TimeoutId$1 } from './Stdlib_Global.js';
import { panic as panic$1 } from './Stdlib_JsError.js';
import { notequal } from './Primitive_object.js';
import './Primitive_bool.js';
import './Primitive_float.js';
import './Primitive_string.js';

function assertEqual(a, b) {
  if (!notequal(a, b)) {
    return;
  }
  throw {
    RE_EXN_ID: "Assert_failure",
    _1: [
      "Stdlib.res",
      153,
      4
    ],
    Error: new Error()
  };
}

let TimeoutId = TimeoutId$1;

let IntervalId = IntervalId$1;

let $$Array;

let $$BigInt;

let Bool;

let Console;

let $$DataView;

let $$Date;

let Dict;

let Exn;

let $$Error;

let Float;

let Int;

let $$Intl;

let JsError;

let JsExn;

let $$JSON;

let Lazy;

let List;

let $$Math;

let Null;

let Nullable;

let $$Object;

let Option;

let Ordering;

let Pair;

let $$Promise;

let $$RegExp;

let Result;

let $$String;

let $$Symbol;

let Type;

let $$Iterator;

let $$AsyncIterator;

let $$Map;

let $$WeakMap;

let $$Set;

let $$WeakSet;

let $$ArrayBuffer;

let $$TypedArray;

let $$Float32Array;

let $$Float64Array;

let $$Int8Array;

let $$Int16Array;

let $$Int32Array;

let $$Uint8Array;

let $$Uint16Array;

let $$Uint32Array;

let $$Uint8ClampedArray;

let $$BigInt64Array;

let $$BigUint64Array;

let panic = panic$1;
/* No side effect */

export { $$Array, $$ArrayBuffer, $$AsyncIterator, $$BigInt, $$BigInt64Array, $$BigUint64Array, $$DataView, $$Date, $$Error, $$Float32Array, $$Float64Array, $$Int16Array, $$Int32Array, $$Int8Array, $$Intl, $$Iterator, $$JSON, $$Map, $$Math, $$Object, $$Promise, $$RegExp, $$Set, $$String, $$Symbol, $$TypedArray, $$Uint16Array, $$Uint32Array, $$Uint8Array, $$Uint8ClampedArray, $$WeakMap, $$WeakSet, Bool, Console, Dict, Exn, Float, Int, IntervalId, JsError, JsExn, Lazy, List, Null, Nullable, Option, Ordering, Pair, Result, TimeoutId, Type, assertEqual, panic };
