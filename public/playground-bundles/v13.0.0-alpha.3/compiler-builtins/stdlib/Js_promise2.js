let then = (function(p, cont) {
    return Promise.resolve(p).then(cont)
  });

let $$catch = (function(p, cont) {
      return Promise.resolve(p).catch(cont)
    });
/* No side effect */

export { $$catch, then };
