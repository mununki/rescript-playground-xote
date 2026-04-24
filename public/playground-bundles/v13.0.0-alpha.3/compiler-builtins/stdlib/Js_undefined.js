import { fromUndefined, valFromOption } from './Primitive_option.js';

function test(x) {
  return x === undefined;
}

function testAny(x) {
  return x === undefined;
}

function getExn(f) {
  let x = fromUndefined(f);
  if (x !== undefined) {
    return valFromOption(x);
  }
  throw new Error("Js.Undefined.getExn");
}

function bind(x, f) {
  let x$1 = fromUndefined(x);
  if (x$1 !== undefined) {
    return f(valFromOption(x$1));
  }
}

function iter(x, f) {
  let x$1 = fromUndefined(x);
  if (x$1 !== undefined) {
    return f(valFromOption(x$1));
  }
}

function fromOption(x) {
  if (x !== undefined) {
    return valFromOption(x);
  }
}

let from_opt = fromOption;

let toOption = fromUndefined;

let to_opt = fromUndefined;
/* No side effect */

export { bind, fromOption, from_opt, getExn, iter, test, testAny, toOption, to_opt };
