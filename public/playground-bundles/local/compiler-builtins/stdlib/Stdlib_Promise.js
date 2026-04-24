import { internalToException } from './Primitive_exceptions.js';

function $$catch(promise, callback) {
  return promise.catch(err => callback(internalToException(err)));
}
/* No side effect */

export { $$catch };
