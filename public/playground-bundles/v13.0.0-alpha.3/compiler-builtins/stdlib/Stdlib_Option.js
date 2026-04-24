import { panic } from './Stdlib_JsError.js';
import { valFromOption, some } from './Primitive_option.js';

function filter(opt, p) {
  if (opt !== undefined && p(valFromOption(opt))) {
    return opt;
  }
}

function forEach(opt, f) {
  if (opt !== undefined) {
    return f(valFromOption(opt));
  }
}

function getOrThrow(x, message) {
  if (x !== undefined) {
    return valFromOption(x);
  } else {
    return panic(message !== undefined ? message : "Option.getOrThrow called for None value");
  }
}

function mapOr(opt, $$default, f) {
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

function getOr(opt, $$default) {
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

function equal(a, b, eq) {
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

function compare(a, b, cmp) {
  if (a !== undefined) {
    if (b !== undefined) {
      return cmp(valFromOption(a), valFromOption(b));
    } else {
      return 1;
    }
  } else if (b !== undefined) {
    return -1;
  } else {
    return 0;
  }
}

function all(options) {
  let acc = [];
  let hasNone = false;
  let index = 0;
  while (hasNone === false && index < options.length) {
    let value = options[index];
    if (value !== undefined) {
      acc.push(valFromOption(value));
      index = index + 1 | 0;
    } else {
      hasNone = true;
    }
  }  if (hasNone) {
    return;
  } else {
    return acc;
  }
}

function all2(param) {
  let b = param[1];
  let a = param[0];
  if (a !== undefined && b !== undefined) {
    return [
      valFromOption(a),
      valFromOption(b)
    ];
  }
}

function all3(param) {
  let c = param[2];
  let b = param[1];
  let a = param[0];
  if (a !== undefined && b !== undefined && c !== undefined) {
    return [
      valFromOption(a),
      valFromOption(b),
      valFromOption(c)
    ];
  }
}

function all4(param) {
  let d = param[3];
  let c = param[2];
  let b = param[1];
  let a = param[0];
  if (a !== undefined && b !== undefined && c !== undefined && d !== undefined) {
    return [
      valFromOption(a),
      valFromOption(b),
      valFromOption(c),
      valFromOption(d)
    ];
  }
}

function all5(param) {
  let e = param[4];
  let d = param[3];
  let c = param[2];
  let b = param[1];
  let a = param[0];
  if (a !== undefined && b !== undefined && c !== undefined && d !== undefined && e !== undefined) {
    return [
      valFromOption(a),
      valFromOption(b),
      valFromOption(c),
      valFromOption(d),
      valFromOption(e)
    ];
  }
}

function all6(param) {
  let f = param[5];
  let e = param[4];
  let d = param[3];
  let c = param[2];
  let b = param[1];
  let a = param[0];
  if (a !== undefined && b !== undefined && c !== undefined && d !== undefined && e !== undefined && f !== undefined) {
    return [
      valFromOption(a),
      valFromOption(b),
      valFromOption(c),
      valFromOption(d),
      valFromOption(e),
      valFromOption(f)
    ];
  }
}

let getExn = getOrThrow;

let mapWithDefault = mapOr;

let getWithDefault = getOr;
/* No side effect */

export { all, all2, all3, all4, all5, all6, compare, equal, filter, flatMap, forEach, getExn, getOr, getOrThrow, getWithDefault, isNone, isSome, map, mapOr, mapWithDefault, orElse };
