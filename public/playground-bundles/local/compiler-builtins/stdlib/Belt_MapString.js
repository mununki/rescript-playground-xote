import { some as some$2, valFromOption } from './Primitive_option.js';
import { checkInvariantInternal as checkInvariantInternal$1, every as every$1, findFirstBy as findFirstBy$1, forEach as forEach$1, isEmpty as isEmpty$1, keepShared, keysToArray as keysToArray$1, map as map$1, mapWithKey as mapWithKey$1, maxKey as maxKey$1, maxKeyUndefined as maxKeyUndefined$1, maxUndefined as maxUndefined$1, maximum as maximum$1, minKey as minKey$1, minKeyUndefined as minKeyUndefined$1, minUndefined as minUndefined$1, minimum as minimum$1, partitionShared, reduce as reduce$1, size as size$1, some as some$1, toArray as toArray$1, toList as toList$1, valuesToArray as valuesToArray$1, singleton, updateValue, bal, removeMinAuxWithRef } from './Belt_internalAVLtree.js';
import { cmp as cmp$1, eq as eq$1, fromArray as fromArray$1, get as get$1, getOrThrow as getOrThrow$1, getUndefined as getUndefined$1, getWithDefault as getWithDefault$1, has as has$1, merge as merge$1, split as split$1 } from './Belt_internalMapString.js';
import './Primitive_int.js';
import './Belt_SortArray.js';
import './Belt_Array.js';
import './Primitive_string.js';

function set(t, newK, newD) {
  if (t === undefined) {
    return singleton(newK, newD);
  }
  let k = t.k;
  if (newK === k) {
    return updateValue(t, newD);
  }
  let v = t.v;
  if (newK < k) {
    return bal(set(t.l, newK, newD), k, v, t.r);
  } else {
    return bal(t.l, k, v, set(t.r, newK, newD));
  }
}

function update(t, x, f) {
  if (t !== undefined) {
    let k = t.k;
    if (x === k) {
      let data = f(some$2(t.v));
      if (data !== undefined) {
        return updateValue(t, valFromOption(data));
      }
      let l = t.l;
      let r = t.r;
      if (l === undefined) {
        return r;
      }
      if (r === undefined) {
        return l;
      }
      let kr = {
        contents: r.k
      };
      let vr = {
        contents: r.v
      };
      let r$1 = removeMinAuxWithRef(r, kr, vr);
      return bal(l, kr.contents, vr.contents, r$1);
    }
    let v = t.v;
    let l$1 = t.l;
    let r$2 = t.r;
    if (x < k) {
      let ll = update(l$1, x, f);
      if (l$1 === ll) {
        return t;
      } else {
        return bal(ll, k, v, r$2);
      }
    }
    let rr = update(r$2, x, f);
    if (r$2 === rr) {
      return t;
    } else {
      return bal(l$1, k, v, rr);
    }
  }
  let data$1 = f(undefined);
  if (data$1 !== undefined) {
    return singleton(x, valFromOption(data$1));
  } else {
    return t;
  }
}

function removeAux(n, x) {
  let v = n.k;
  let l = n.l;
  let r = n.r;
  if (x === v) {
    if (l === undefined) {
      return r;
    }
    if (r === undefined) {
      return l;
    }
    let kr = {
      contents: r.k
    };
    let vr = {
      contents: r.v
    };
    let r$1 = removeMinAuxWithRef(r, kr, vr);
    return bal(l, kr.contents, vr.contents, r$1);
  }
  if (x < v) {
    if (l === undefined) {
      return n;
    }
    let ll = removeAux(l, x);
    if (ll === l) {
      return n;
    } else {
      return bal(ll, v, n.v, r);
    }
  }
  if (r === undefined) {
    return n;
  }
  let rr = removeAux(r, x);
  return bal(l, v, n.v, rr);
}

function remove(n, x) {
  if (n !== undefined) {
    return removeAux(n, x);
  }
}

function removeMany(t, keys) {
  let len = keys.length;
  if (t !== undefined) {
    let _t = t;
    let _i = 0;
    while (true) {
      let i = _i;
      let t$1 = _t;
      if (i >= len) {
        return t$1;
      }
      let ele = keys[i];
      let u = removeAux(t$1, ele);
      if (u === undefined) {
        return u;
      }
      _i = i + 1 | 0;
      _t = u;
      continue;
    }  }
}

function mergeMany(h, arr) {
  let len = arr.length;
  let v = h;
  for (let i = 0; i < len; ++i) {
    let match = arr[i];
    v = set(v, match[0], match[1]);
  }
  return v;
}

let empty;

let isEmpty = isEmpty$1;

let has = has$1;

let cmpU = cmp$1;

let cmp = cmp$1;

let eqU = eq$1;

let eq = eq$1;

let findFirstByU = findFirstBy$1;

let findFirstBy = findFirstBy$1;

let forEachU = forEach$1;

let forEach = forEach$1;

let reduceU = reduce$1;

let reduce = reduce$1;

let everyU = every$1;

let every = every$1;

let someU = some$1;

let some = some$1;

let size = size$1;

let toList = toList$1;

let toArray = toArray$1;

let fromArray = fromArray$1;

let keysToArray = keysToArray$1;

let valuesToArray = valuesToArray$1;

let minKey = minKey$1;

let minKeyUndefined = minKeyUndefined$1;

let maxKey = maxKey$1;

let maxKeyUndefined = maxKeyUndefined$1;

let minimum = minimum$1;

let minUndefined = minUndefined$1;

let maximum = maximum$1;

let maxUndefined = maxUndefined$1;

let get = get$1;

let getUndefined = getUndefined$1;

let getWithDefault = getWithDefault$1;

let getExn = getOrThrow$1;

let getOrThrow = getOrThrow$1;

let checkInvariantInternal = checkInvariantInternal$1;

let updateU = update;

let mergeU = merge$1;

let merge = merge$1;

let keepU = keepShared;

let keep = keepShared;

let partitionU = partitionShared;

let partition = partitionShared;

let split = split$1;

let mapU = map$1;

let map = map$1;

let mapWithKeyU = mapWithKey$1;

let mapWithKey = mapWithKey$1;
/* No side effect */

export { checkInvariantInternal, cmp, cmpU, empty, eq, eqU, every, everyU, findFirstBy, findFirstByU, forEach, forEachU, fromArray, get, getExn, getOrThrow, getUndefined, getWithDefault, has, isEmpty, keep, keepU, keysToArray, map, mapU, mapWithKey, mapWithKeyU, maxKey, maxKeyUndefined, maxUndefined, maximum, merge, mergeMany, mergeU, minKey, minKeyUndefined, minUndefined, minimum, partition, partitionU, reduce, reduceU, remove, removeMany, set, size, some, someU, split, toArray, toList, update, updateU, valuesToArray };
