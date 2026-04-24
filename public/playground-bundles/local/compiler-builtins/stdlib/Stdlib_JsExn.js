import { some } from './Primitive_option.js';

function fromException(exn) {
  if (exn.RE_EXN_ID === "JsExn") {
    return some(exn._1);
  }
}

let getOrUndefined = (fieldName => t => (t && typeof t[fieldName] === "string" ? t[fieldName] : undefined));

let stack = getOrUndefined("stack");

let message = getOrUndefined("message");

let name = getOrUndefined("name");

let fileName = getOrUndefined("fileName");
/* stack Not a pure module */

export { fileName, fromException, message, name, stack };
