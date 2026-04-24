import { valFromOption, some as some$1 } from './Primitive_option.js';

function some(x) {
  return some$1(x);
}

function isSome(x) {
  return x !== undefined;
}

function isSomeValue(eq, v, x) {
  if (x !== undefined) {
    return eq(v, valFromOption(x));
  } else {
    return false;
  }
}

function isNone(x) {
  return x === undefined;
}

function getExn(x) {
  if (x !== undefined) {
    return valFromOption(x);
  }
  throw new Error("getExn");
}

function equal(eq, a, b) {
  if (a !== undefined) {
    if (b !== undefined) {
      return eq(valFromOption(a), valFromOption(b));
    } else {
      return false;
    }
  } else {
    return b === undefined;
  }
}

function andThen(f, x) {
  if (x !== undefined) {
    return f(valFromOption(x));
  }
}

function map(f, x) {
  if (x !== undefined) {
    return some$1(f(valFromOption(x)));
  }
}

function getWithDefault(a, x) {
  if (x !== undefined) {
    return valFromOption(x);
  } else {
    return a;
  }
}

function filter(f, x) {
  if (x === undefined) {
    return;
  }
  let x$1 = valFromOption(x);
  if (f(x$1)) {
    return some$1(x$1);
  }
}

function firstSome(a, b) {
  if (a !== undefined) {
    return a;
  } else if (b !== undefined) {
    return b;
  } else {
    return;
  }
}

let $$default = getWithDefault;
/* No side effect */

export { andThen, $$default as default, equal, filter, firstSome, getExn, getWithDefault, isNone, isSome, isSomeValue, map, some };
