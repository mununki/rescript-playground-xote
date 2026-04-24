import { some as some$2, valFromOption } from './Primitive_option.js';
import { checkInvariantInternal as checkInvariantInternal$1, cmp as cmp$1, eq as eq$1, every as every$1, forEach as forEach$1, fromArray as fromArray$1, get as get$1, getOrThrow as getOrThrow$1, getUndefined as getUndefined$1, getWithDefault as getWithDefault$1, has as has$1, keysToArray as keysToArray$1, map as map$1, mapWithKey as mapWithKey$1, maxKey as maxKey$1, maxKeyUndefined as maxKeyUndefined$1, maxUndefined as maxUndefined$1, maximum as maximum$1, minKey as minKey$1, minKeyUndefined as minKeyUndefined$1, minUndefined as minUndefined$1, minimum as minimum$1, reduce as reduce$1, updateMutate, size as size$1, some as some$1, toArray as toArray$1, toList as toList$1, valuesToArray as valuesToArray$1, removeMinAuxWithRootMutate, balMutate, singleton } from './Belt_internalAVLtree.js';
import './Primitive_int.js';
import './Belt_SortArray.js';
import './Belt_Array.js';

function removeMutateAux(nt, x, cmp) {
  let k = nt.k;
  let c = cmp(x, k);
  if (c === 0) {
    let l = nt.l;
    let r = nt.r;
    if (l !== undefined) {
      if (r !== undefined) {
        nt.r = removeMinAuxWithRootMutate(nt, r);
        return balMutate(nt);
      } else {
        return l;
      }
    } else if (r !== undefined) {
      return r;
    } else {
      return l;
    }
  }
  if (c < 0) {
    let l$1 = nt.l;
    if (l$1 !== undefined) {
      nt.l = removeMutateAux(l$1, x, cmp);
      return balMutate(nt);
    } else {
      return nt;
    }
  }
  let r$1 = nt.r;
  if (r$1 !== undefined) {
    nt.r = removeMutateAux(r$1, x, cmp);
    return balMutate(nt);
  } else {
    return nt;
  }
}

function remove(d, k) {
  let oldRoot = d.data;
  if (oldRoot === undefined) {
    return;
  }
  let newRoot = removeMutateAux(oldRoot, k, d.cmp);
  if (newRoot !== oldRoot) {
    d.data = newRoot;
    return;
  }
}

function removeArrayMutateAux(_t, xs, _i, len, cmp) {
  while (true) {
    let i = _i;
    let t = _t;
    if (i >= len) {
      return t;
    }
    let ele = xs[i];
    let u = removeMutateAux(t, ele, cmp);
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
  let newRoot = removeArrayMutateAux(oldRoot, xs, 0, len, d.cmp);
  if (newRoot !== oldRoot) {
    d.data = newRoot;
    return;
  }
}

function updateDone(t, x, f, cmp) {
  if (t !== undefined) {
    let k = t.k;
    let c = cmp(x, k);
    if (c === 0) {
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
      } else if (r !== undefined) {
        return r;
      } else {
        return l;
      }
    }
    if (c < 0) {
      t.l = updateDone(t.l, x, f, cmp);
    } else {
      t.r = updateDone(t.r, x, f, cmp);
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
  let newRoot = updateDone(oldRoot, x, f, t.cmp);
  if (newRoot !== oldRoot) {
    t.data = newRoot;
    return;
  }
}

function make(id) {
  return {
    cmp: id.cmp,
    data: undefined
  };
}

function clear(m) {
  m.data = undefined;
}

function isEmpty(d) {
  let x = d.data;
  return x === undefined;
}

function minKey(m) {
  return minKey$1(m.data);
}

function minKeyUndefined(m) {
  return minKeyUndefined$1(m.data);
}

function maxKey(m) {
  return maxKey$1(m.data);
}

function maxKeyUndefined(m) {
  return maxKeyUndefined$1(m.data);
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

function forEach(d, f) {
  forEach$1(d.data, f);
}

function reduce(d, acc, cb) {
  return reduce$1(d.data, acc, cb);
}

function every(d, p) {
  return every$1(d.data, p);
}

function some(d, p) {
  return some$1(d.data, p);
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

function cmp(m1, m2, cmp$1$1) {
  return cmp$1(m1.data, m2.data, m1.cmp, cmp$1$1);
}

function eq(m1, m2, cmp) {
  return eq$1(m1.data, m2.data, m1.cmp, cmp);
}

function map(m, f) {
  return {
    cmp: m.cmp,
    data: map$1(m.data, f)
  };
}

function mapWithKey(m, f) {
  return {
    cmp: m.cmp,
    data: mapWithKey$1(m.data, f)
  };
}

function get(m, x) {
  return get$1(m.data, x, m.cmp);
}

function getUndefined(m, x) {
  return getUndefined$1(m.data, x, m.cmp);
}

function getWithDefault(m, x, def) {
  return getWithDefault$1(m.data, x, def, m.cmp);
}

function getOrThrow(m, x) {
  return getOrThrow$1(m.data, x, m.cmp);
}

function has(m, x) {
  return has$1(m.data, x, m.cmp);
}

function fromArray(data, id) {
  let cmp = id.cmp;
  return {
    cmp: cmp,
    data: fromArray$1(data, cmp)
  };
}

function set(m, e, v) {
  let oldRoot = m.data;
  let newRoot = updateMutate(oldRoot, e, v, m.cmp);
  if (newRoot !== oldRoot) {
    m.data = newRoot;
    return;
  }
}

function mergeManyAux(t, xs, cmp) {
  let v = t;
  for (let i = 0, i_finish = xs.length; i < i_finish; ++i) {
    let match = xs[i];
    v = updateMutate(v, match[0], match[1], cmp);
  }
  return v;
}

function mergeMany(d, xs) {
  let oldRoot = d.data;
  let newRoot = mergeManyAux(oldRoot, xs, d.cmp);
  if (newRoot !== oldRoot) {
    d.data = newRoot;
    return;
  }
}

let Int;

let $$String;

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

export { $$String, Int, checkInvariantInternal, clear, cmp, cmpU, eq, eqU, every, everyU, forEach, forEachU, fromArray, get, getExn, getOrThrow, getUndefined, getWithDefault, has, isEmpty, keysToArray, make, map, mapU, mapWithKey, mapWithKeyU, maxKey, maxKeyUndefined, maxUndefined, maximum, mergeMany, minKey, minKeyUndefined, minUndefined, minimum, reduce, reduceU, remove, removeMany, set, size, some, someU, toArray, toList, update, updateU, valuesToArray };
