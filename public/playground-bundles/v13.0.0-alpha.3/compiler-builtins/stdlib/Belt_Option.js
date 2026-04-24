import { valFromOption, some } from './Primitive_option.js';

function keep(opt, p) {
  if (opt !== undefined && p(valFromOption(opt))) {
    return opt;
  }
}

function forEach(opt, f) {
  if (opt !== undefined) {
    return f(valFromOption(opt));
  }
}

function getOrThrow(x) {
  if (x !== undefined) {
    return valFromOption(x);
  }
  throw {
    RE_EXN_ID: "Not_found",
    Error: new Error()
  };
}

function mapWithDefault(opt, $$default, f) {
  if (opt !== undefined) {
    return f(valFromOption(opt));
  } else {
    return $$default;
  }
}

function map(opt, f) {
  if (opt !== undefined) {
    return some(f(valFromOption(opt)));
  }
}

function flatMap(opt, f) {
  if (opt !== undefined) {
    return f(valFromOption(opt));
  }
}

function getWithDefault(opt, $$default) {
  if (opt !== undefined) {
    return valFromOption(opt);
  } else {
    return $$default;
  }
}

function orElse(opt, other) {
  if (opt !== undefined) {
    return opt;
  } else {
    return other;
  }
}

function isSome(x) {
  return x !== undefined;
}

function isNone(x) {
  return x === undefined;
}

function eq(a, b, f) {
  if (a !== undefined) {
    if (b !== undefined) {
      return f(valFromOption(a), valFromOption(b));
    } else {
      return false;
    }
  } else {
    return b === undefined;
  }
}

function cmp(a, b, f) {
  if (a !== undefined) {
    if (b !== undefined) {
      return f(valFromOption(a), valFromOption(b));
    } else {
      return 1;
    }
  } else if (b !== undefined) {
    return -1;
  } else {
    return 0;
  }
}

let keepU = keep;

let forEachU = forEach;

let getExn = getOrThrow;

let mapWithDefaultU = mapWithDefault;

let mapU = map;

let flatMapU = flatMap;

let eqU = eq;

let cmpU = cmp;
/* No side effect */

export { cmp, cmpU, eq, eqU, flatMap, flatMapU, forEach, forEachU, getExn, getOrThrow, getWithDefault, isNone, isSome, keep, keepU, map, mapU, mapWithDefault, mapWithDefaultU, orElse };
