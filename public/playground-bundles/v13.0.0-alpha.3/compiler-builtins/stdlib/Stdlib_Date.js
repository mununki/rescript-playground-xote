import { compare as compare$1 } from './Primitive_float.js';

let UTC = {};

function equal(a, b) {
  return a.getTime() === b.getTime();
}

function compare(a, b) {
  return compare$1(a.getTime(), b.getTime());
}
/* No side effect */

export { UTC, compare, equal };
