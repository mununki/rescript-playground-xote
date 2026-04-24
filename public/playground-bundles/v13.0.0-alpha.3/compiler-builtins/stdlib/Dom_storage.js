import { fromNull } from './Primitive_option.js';

function getItem(s, obj) {
  return fromNull(obj.getItem(s));
}

function setItem(k, v, obj) {
  obj.setItem(k, v);
}

function removeItem(s, obj) {
  obj.removeItem(s);
}

function key(i, obj) {
  return fromNull(obj.key(i));
}
/* No side effect */

export { getItem, key, removeItem, setItem };
