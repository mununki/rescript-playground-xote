import { some as some$2, valFromOption } from './Primitive_option.js';
import { checkInvariantInternal as checkInvariantInternal$1, cmp as cmp$1, eq as eq$1, every as every$1, findFirstBy as findFirstBy$1, forEach as forEach$1, fromArray as fromArray$1, get as get$1, getOrThrow as getOrThrow$1, getUndefined as getUndefined$1, getWithDefault as getWithDefault$1, has as has$1, isEmpty as isEmpty$1, keepShared, keysToArray as keysToArray$1, map as map$1, mapWithKey as mapWithKey$1, maxKey as maxKey$1, maxKeyUndefined as maxKeyUndefined$1, maxUndefined as maxUndefined$1, maximum as maximum$1, minKey as minKey$1, minKeyUndefined as minKeyUndefined$1, minUndefined as minUndefined$1, minimum as minimum$1, partitionShared, reduce as reduce$1, size as size$1, some as some$1, toArray as toArray$1, toList as toList$1, valuesToArray as valuesToArray$1, keepMap, concatOrJoin, singleton, updateValue, bal, removeMinAuxWithRef, join } from './Belt_internalAVLtree.js';
import './Primitive_int.js';
import './Belt_SortArray.js';
import './Belt_Array.js';

function set(t, newK, newD, cmp) {
  if (t === undefined) {
    return singleton(newK, newD);
  }
  let k = t.k;
  let c = cmp(newK, k);
  if (c === 0) {
    return updateValue(t, newD);
  }
  let l = t.l;
  let r = t.r;
  let v = t.v;
  if (c < 0) {
    return bal(set(l, newK, newD, cmp), k, v, r);
  } else {
    return bal(l, k, v, set(r, newK, newD, cmp));
  }
}

function update(t, newK, f, cmp) {
  if (t !== undefined) {
    let k = t.k;
    let c = cmp(newK, k);
    if (c === 0) {
      let newD = f(some$2(t.v));
      if (newD !== undefined) {
        return updateValue(t, valFromOption(newD));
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
    let l$1 = t.l;
    let r$2 = t.r;
    let v = t.v;
    if (c < 0) {
      let ll = update(l$1, newK, f, cmp);
      if (l$1 === ll) {
        return t;
      } else {
        return bal(ll, k, v, r$2);
      }
    }
    let rr = update(r$2, newK, f, cmp);
    if (r$2 === rr) {
      return t;
    } else {
      return bal(l$1, k, v, rr);
    }
  }
  let newD$1 = f(undefined);
  if (newD$1 !== undefined) {
    return singleton(newK, valFromOption(newD$1));
  } else {
    return t;
  }
}

function removeAux0(n, x, cmp) {
  let v = n.k;
  let l = n.l;
  let r = n.r;
  let c = cmp(x, v);
  if (c === 0) {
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
  if (c < 0) {
    if (l === undefined) {
      return n;
    }
    let ll = removeAux0(l, x, cmp);
    if (ll === l) {
      return n;
    } else {
      return bal(ll, v, n.v, r);
    }
  }
  if (r === undefined) {
    return n;
  }
  let rr = removeAux0(r, x, cmp);
  if (rr === r) {
    return n;
  } else {
    return bal(l, v, n.v, rr);
  }
}

function remove(n, x, cmp) {
  if (n !== undefined) {
    return removeAux0(n, x, cmp);
  }
}

function mergeMany(h, arr, cmp) {
  let len = arr.length;
  let v = h;
  for (let i = 0; i < len; ++i) {
    let match = arr[i];
    v = set(v, match[0], match[1], cmp);
  }
  return v;
}

function splitAuxPivot(n, x, pres, cmp) {
  let v = n.k;
  let d = n.v;
  let l = n.l;
  let r = n.r;
  let c = cmp(x, v);
  if (c === 0) {
    pres.contents = some$2(d);
    return [
      l,
      r
    ];
  }
  if (c < 0) {
    if (l === undefined) {
      return [
        undefined,
        n
      ];
    }
    let match = splitAuxPivot(l, x, pres, cmp);
    return [
      match[0],
      join(match[1], v, d, r)
    ];
  }
  if (r === undefined) {
    return [
      n,
      undefined
    ];
  }
  let match$1 = splitAuxPivot(r, x, pres, cmp);
  return [
    join(l, v, d, match$1[0]),
    match$1[1]
  ];
}

function split(n, x, cmp) {
  if (n === undefined) {
    return [
      [
        undefined,
        undefined
      ],
      undefined
    ];
  }
  let pres = {
    contents: undefined
  };
  let v = splitAuxPivot(n, x, pres, cmp);
  return [
    v,
    pres.contents
  ];
}

function merge(s1, s2, f, cmp) {
  if (s1 === undefined) {
    if (s2 !== undefined) {
      return keepMap(s2, (k, v) => f(k, undefined, some$2(v)));
    } else {
      return;
    }
  }
  if (s2 === undefined) {
    return keepMap(s1, (k, v) => f(k, some$2(v), undefined));
  }
  if (s1.h >= s2.h) {
    let v1 = s1.k;
    let d1 = s1.v;
    let l1 = s1.l;
    let r1 = s1.r;
    let d2 = {
      contents: undefined
    };
    let match = splitAuxPivot(s2, v1, d2, cmp);
    let d2$1 = d2.contents;
    let newLeft = merge(l1, match[0], f, cmp);
    let newD = f(v1, some$2(d1), d2$1);
    let newRight = merge(r1, match[1], f, cmp);
    return concatOrJoin(newLeft, v1, newD, newRight);
  }
  let v2 = s2.k;
  let d2$2 = s2.v;
  let l2 = s2.l;
  let r2 = s2.r;
  let d1$1 = {
    contents: undefined
  };
  let match$1 = splitAuxPivot(s1, v2, d1$1, cmp);
  let d1$2 = d1$1.contents;
  let newLeft$1 = merge(match$1[0], l2, f, cmp);
  let newD$1 = f(v2, d1$2, some$2(d2$2));
  let newRight$1 = merge(match$1[1], r2, f, cmp);
  return concatOrJoin(newLeft$1, v2, newD$1, newRight$1);
}

function removeMany(t, keys, cmp) {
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
      let u = removeAux0(t$1, ele, cmp);
      if (u === undefined) {
        return u;
      }
      _i = i + 1 | 0;
      _t = u;
      continue;
    }  }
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

let mergeU = merge;

let keepU = keepShared;

let keep = keepShared;

let partitionU = partitionShared;

let partition = partitionShared;

let mapU = map$1;

let map = map$1;

let mapWithKeyU = mapWithKey$1;

let mapWithKey = mapWithKey$1;
/* No side effect */

export { checkInvariantInternal, cmp, cmpU, empty, eq, eqU, every, everyU, findFirstBy, findFirstByU, forEach, forEachU, fromArray, get, getExn, getOrThrow, getUndefined, getWithDefault, has, isEmpty, keep, keepU, keysToArray, map, mapU, mapWithKey, mapWithKeyU, maxKey, maxKeyUndefined, maxUndefined, maximum, merge, mergeMany, mergeU, minKey, minKeyUndefined, minUndefined, minimum, partition, partitionU, reduce, reduceU, remove, removeMany, set, size, some, someU, split, toArray, toList, update, updateU, valuesToArray };
