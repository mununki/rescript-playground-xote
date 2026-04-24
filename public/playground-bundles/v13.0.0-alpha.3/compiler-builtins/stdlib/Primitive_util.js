function raiseWhenNotFound(x) {
  if (x == null) {
    throw {
      RE_EXN_ID: "Not_found",
      Error: new Error()
    };
  }
  return x;
}

let Js;
/* No side effect */

export { Js, raiseWhenNotFound };
