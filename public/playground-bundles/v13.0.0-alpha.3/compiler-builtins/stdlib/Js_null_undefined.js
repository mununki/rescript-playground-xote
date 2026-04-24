import { valFromOption } from './Primitive_option.js';

function bind(x, f) {
  if (x == null) {
    return x;
  } else {
    return f(x);
  }
}

function iter(x, f) {
  if (!(x == null)) {
    return f(x);
  }
}

function fromOption(x) {
  if (x !== undefined) {
    return valFromOption(x);
  }
}

let from_opt = fromOption;
/* No side effect */

export { bind, fromOption, from_opt, iter };
