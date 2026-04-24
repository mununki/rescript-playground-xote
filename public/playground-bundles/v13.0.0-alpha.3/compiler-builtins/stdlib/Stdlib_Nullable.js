import { compare as compare$1, equal as equal$1 } from './Stdlib_Option.js';
import { some, valFromOption } from './Primitive_option.js';
import './Stdlib_JsError.js';

function fromOption(option) {
  if (option !== undefined) {
    return valFromOption(option);
  }
}

function equal(a, b, eq) {
  return equal$1((a == null) ? undefined : some(a), (b == null) ? undefined : some(b), eq);
}

function compare(a, b, cmp) {
  return compare$1((a == null) ? undefined : some(a), (b == null) ? undefined : some(b), cmp);
}

function getOr(value, $$default) {
  if (value == null) {
    return $$default;
  } else {
    return value;
  }
}

function getOrThrow(value) {
  if (!(value == null)) {
    return value;
  }
  throw {
    RE_EXN_ID: "Invalid_argument",
    _1: "Nullable.getOrThrow: value is null or undefined",
    Error: new Error()
  };
}

function forEach(value, f) {
  if (!(value == null)) {
    return f(value);
  }
}

function map(value, f) {
  if (value == null) {
    return value;
  } else {
    return f(value);
  }
}

function mapOr(value, $$default, f) {
  if (value == null) {
    return $$default;
  } else {
    return f(value);
  }
}

function flatMap(value, f) {
  if (value == null) {
    return value;
  } else {
    return f(value);
  }
}

let getWithDefault = getOr;

let getExn = getOrThrow;

let mapWithDefault = mapOr;
/* No side effect */

export { compare, equal, flatMap, forEach, fromOption, getExn, getOr, getOrThrow, getWithDefault, map, mapOr, mapWithDefault };
