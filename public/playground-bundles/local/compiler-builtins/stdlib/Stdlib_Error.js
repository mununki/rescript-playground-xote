import { $$Error } from './Stdlib_Exn.js';
import { some } from './Primitive_option.js';

function fromException(exn) {
  if (exn.RE_EXN_ID === $$Error) {
    return some(exn._1);
  }
}

let $$EvalError = {};

let $$RangeError = {};

let $$ReferenceError = {};

let $$SyntaxError = {};

let $$TypeError = {};

let $$URIError = {};

function panic(msg) {
  throw new Error(`Panic! ` + msg);
}
/* No side effect */

export { $$EvalError, $$RangeError, $$ReferenceError, $$SyntaxError, $$TypeError, $$URIError, fromException, panic };
