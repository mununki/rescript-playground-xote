import { some as some$2, valFromOption } from './Primitive_option.js';
import { checkInvariantInternal as checkInvariantInternal$1, every as every$1, forEach as forEach$1, keysToArray as keysToArray$1, map as map$1, mapWithKey as mapWithKey$1, maxKey as maxKey$1, maxKeyUndefined as maxKeyUndefined$1, maxUndefined as maxUndefined$1, maximum as maximum$1, minKey as minKey$1, minKeyUndefined as minKeyUndefined$1, minUndefined as minUndefined$1, minimum as minimum$1, reduce as reduce$1, size as size$1, some as some$1, toArray as toArray$1, toList as toList$1, valuesToArray as valuesToArray$1, removeMinAuxWithRootMutate, balMutate, singleton } from './Belt_internalAVLtree.js';
import { cmp as cmp$1, eq as eq$1, fromArray as fromArray$1, get as get$1, getOrThrow as getOrThrow$1, getUndefined as getUndefined$1, getWithDefault as getWithDefault$1, has as has$1, addMutate } from './Belt_internalMapString.js';
import './Primitive_int.js';
import './Belt_SortArray.js';
import './Belt_Array.js';
import './Primitive_string.js';

function make() {
  return {
    data: undefined
  };
}

function isEmpty(m) {
  let x = m.data;
  return x === undefined;
}

function clear(m) {
  m.data = undefined;
}

function minKeyUndefined(m) {
  return minKeyUndefined$1(m.data);
}

function minKey(m) {
  return minKey$1(m.data);
}

function maxKeyUndefined(m) {
  return maxKeyUndefined$1(m.data);
}

function maxKey(m) {
  return maxKey$1(m.data);
}

function minimum(m) {
  return minimum$1(m.data);
}

function minUndefined(m) {
  return minUndefined$1(m.data);
}

function maximum(m) {
  return maximum$1(m.data);
}

function maxUndefined(m) {
  return maxUndefined$1(m.data);
}

function set(m, k, v) {
  let old_data = m.data;
  let v$1 = addMutate(old_data, k, v);
  if (v$1 !== old_data) {
    m.data = v$1;
    return;
  }
}

function forEach(d, f) {
  forEach$1(d.data, f);
}

function map(d, f) {
  return {
    data: map$1(d.data, f)
  };
}

function mapWithKey(d, f) {
  return {
    data: mapWithKey$1(d.data, f)
  };
}

function reduce(d, acc, f) {
  return reduce$1(d.data, acc, f);
}

function every(d, f) {
  return every$1(d.data, f);
}

function some(d, f) {
  return some$1(d.data, f);
}

function size(d) {
  return size$1(d.data);
}

function toList(d) {
  return toList$1(d.data);
}

function toArray(d) {
  return toArray$1(d.data);
}

function keysToArray(d) {
  return keysToArray$1(d.data);
}

function valuesToArray(d) {
  return valuesToArray$1(d.data);
}

function checkInvariantInternal(d) {
  checkInvariantInternal$1(d.data);
}

function has(d, v) {
  return has$1(d.data, v);
}

function removeMutateAux(nt, x) {
  let k = nt.k;
  if (x === k) {
    let l = nt.l;
    let r = nt.r;
    if (l !== undefined) {
      if (r !== undefined) {
        nt.r = removeMinAuxWithRootMutate(nt, r);
        return balMutate(nt);
      } else {
        return l;
      }
    } else {
      return r;
    }
  }
  if (x < k) {
    let l$1 = nt.l;
    if (l$1 !== undefined) {
      nt.l = removeMutateAux(l$1, x);
      return balMutate(nt);
    } else {
      return nt;
    }
  }
  let r$1 = nt.r;
  if (r$1 !== undefined) {
    nt.r = removeMutateAux(r$1, x);
    return balMutate(nt);
  } else {
    return nt;
  }
}

function remove(d, v) {
  let oldRoot = d.data;
  if (oldRoot === undefined) {
    return;
  }
  let newRoot = removeMutateAux(oldRoot, v);
  if (newRoot !== oldRoot) {
    d.data = newRoot;
    return;
  }
}

function updateDone(t, x, f) {
  if (t !== undefined) {
    let k = t.k;
    if (k === x) {
      let data = f(some$2(t.v));
      if (data !== undefined) {
        t.v = valFromOption(data);
        return t;
      }
      let l = t.l;
      let r = t.r;
      if (l !== undefined) {
        if (r !== undefined) {
          t.r = removeMinAuxWithRootMutate(t, r);
          return balMutate(t);
        } else {
          return l;
        }
      } else {
        return r;
      }
    }
    let l$1 = t.l;
    let r$1 = t.r;
    if (x < k) {
      let ll = updateDone(l$1, x, f);
      t.l = ll;
    } else {
      t.r = updateDone(r$1, x, f);
    }
    return balMutate(t);
  }
  let data$1 = f(undefined);
  if (data$1 !== undefined) {
    return singleton(x, valFromOption(data$1));
  } else {
    return t;
  }
}

function update(t, x, f) {
  let oldRoot = t.data;
  let newRoot = updateDone(oldRoot, x, f);
  if (newRoot !== oldRoot) {
    t.data = newRoot;
    return;
  }
}

function removeArrayMutateAux(_t, xs, _i, len) {
  while (true) {
    let i = _i;
    let t = _t;
    if (i >= len) {
      return t;
    }
    let ele = xs[i];
    let u = removeMutateAux(t, ele);
    if (u === undefined) {
      return;
    }
    _i = i + 1 | 0;
    _t = u;
    continue;
  }}

function removeMany(d, xs) {
  let oldRoot = d.data;
  if (oldRoot === undefined) {
    return;
  }
  let len = xs.length;
  let newRoot = removeArrayMutateAux(oldRoot, xs, 0, len);
  if (newRoot !== oldRoot) {
    d.data = newRoot;
    return;
  }
}

function fromArray(xs) {
  return {
    data: fromArray$1(xs)
  };
}

function cmp(d0, d1, f) {
  return cmp$1(d0.data, d1.data, f);
}

function eq(d0, d1, f) {
  return eq$1(d0.data, d1.data, f);
}

function get(d, x) {
  return get$1(d.data, x);
}

function getUndefined(d, x) {
  return getUndefined$1(d.data, x);
}

function getWithDefault(d, x, def) {
  return getWithDefault$1(d.data, x, def);
}

function getOrThrow(d, x) {
  return getOrThrow$1(d.data, x);
}

let cmpU = cmp;

let eqU = eq;

let forEachU = forEach;

let reduceU = reduce;

let everyU = every;

let someU = some;

let getExn = getOrThrow;

let updateU = update;

let mapU = map;

let mapWithKeyU = mapWithKey;
/* No side effect */

export { checkInvariantInternal, clear, cmp, cmpU, eq, eqU, every, everyU, forEach, forEachU, fromArray, get, getExn, getOrThrow, getUndefined, getWithDefault, has, isEmpty, keysToArray, make, map, mapU, mapWithKey, mapWithKeyU, maxKey, maxKeyUndefined, maxUndefined, maximum, minKey, minKeyUndefined, minUndefined, minimum, reduce, reduceU, remove, removeMany, set, size, some, someU, toArray, toList, update, updateU, valuesToArray };
