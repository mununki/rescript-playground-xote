import { checkInvariantInternal as checkInvariantInternal$1, cmp as cmp$1, eq as eq$1, every as every$1, forEach as forEach$1, fromArray as fromArray$1, fromSortedArrayUnsafe as fromSortedArrayUnsafe$1, get as get$1, getOrThrow as getOrThrow$1, getUndefined as getUndefined$1, has as has$1, isEmpty as isEmpty$1, keepShared, maxUndefined as maxUndefined$1, maximum as maximum$1, minUndefined as minUndefined$1, minimum as minimum$1, partitionShared, reduce as reduce$1, size as size$1, some as some$1, subset as subset$1, toArray as toArray$1, toList as toList$1, singleton, bal, joinShared, concatShared, removeMinAuxWithRef } from './Belt_internalAVLset.js';
import './Primitive_int.js';
import './Belt_SortArray.js';
import './Belt_Array.js';
import './Primitive_option.js';

function add(t, x, cmp) {
  if (t === undefined) {
    return singleton(x);
  }
  let k = t.v;
  let c = cmp(x, k);
  if (c === 0) {
    return t;
  }
  let l = t.l;
  let r = t.r;
  if (c < 0) {
    let ll = add(l, x, cmp);
    if (ll === l) {
      return t;
    } else {
      return bal(ll, k, r);
    }
  }
  let rr = add(r, x, cmp);
  if (rr === r) {
    return t;
  } else {
    return bal(l, k, rr);
  }
}

function remove(t, x, cmp) {
  if (t === undefined) {
    return t;
  }
  let v = t.v;
  let l = t.l;
  let r = t.r;
  let c = cmp(x, v);
  if (c === 0) {
    if (l === undefined) {
      return r;
    }
    if (r === undefined) {
      return l;
    }
    let v$1 = {
      contents: r.v
    };
    let r$1 = removeMinAuxWithRef(r, v$1);
    return bal(l, v$1.contents, r$1);
  }
  if (c < 0) {
    let ll = remove(l, x, cmp);
    if (ll === l) {
      return t;
    } else {
      return bal(ll, v, r);
    }
  }
  let rr = remove(r, x, cmp);
  if (rr === r) {
    return t;
  } else {
    return bal(l, v, rr);
  }
}

function mergeMany(h, arr, cmp) {
  let len = arr.length;
  let v = h;
  for (let i = 0; i < len; ++i) {
    let key = arr[i];
    v = add(v, key, cmp);
  }
  return v;
}

function removeMany(h, arr, cmp) {
  let len = arr.length;
  let v = h;
  for (let i = 0; i < len; ++i) {
    let key = arr[i];
    v = remove(v, key, cmp);
  }
  return v;
}

function splitAuxNoPivot(cmp, n, x) {
  let v = n.v;
  let l = n.l;
  let r = n.r;
  let c = cmp(x, v);
  if (c === 0) {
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
    let match = splitAuxNoPivot(cmp, l, x);
    return [
      match[0],
      joinShared(match[1], v, r)
    ];
  }
  if (r === undefined) {
    return [
      n,
      undefined
    ];
  }
  let match$1 = splitAuxNoPivot(cmp, r, x);
  return [
    joinShared(l, v, match$1[0]),
    match$1[1]
  ];
}

function splitAuxPivot(cmp, n, x, pres) {
  let v = n.v;
  let l = n.l;
  let r = n.r;
  let c = cmp(x, v);
  if (c === 0) {
    pres.contents = true;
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
    let match = splitAuxPivot(cmp, l, x, pres);
    return [
      match[0],
      joinShared(match[1], v, r)
    ];
  }
  if (r === undefined) {
    return [
      n,
      undefined
    ];
  }
  let match$1 = splitAuxPivot(cmp, r, x, pres);
  return [
    joinShared(l, v, match$1[0]),
    match$1[1]
  ];
}

function split(t, x, cmp) {
  if (t === undefined) {
    return [
      [
        undefined,
        undefined
      ],
      false
    ];
  }
  let pres = {
    contents: false
  };
  let v = splitAuxPivot(cmp, t, x, pres);
  return [
    v,
    pres.contents
  ];
}

function union(s1, s2, cmp) {
  if (s1 === undefined) {
    return s2;
  }
  if (s2 === undefined) {
    return s1;
  }
  let h1 = s1.h;
  let h2 = s2.h;
  if (h1 >= h2) {
    if (h2 === 1) {
      return add(s1, s2.v, cmp);
    }
    let v1 = s1.v;
    let l1 = s1.l;
    let r1 = s1.r;
    let match = splitAuxNoPivot(cmp, s2, v1);
    return joinShared(union(l1, match[0], cmp), v1, union(r1, match[1], cmp));
  }
  if (h1 === 1) {
    return add(s2, s1.v, cmp);
  }
  let v2 = s2.v;
  let l2 = s2.l;
  let r2 = s2.r;
  let match$1 = splitAuxNoPivot(cmp, s1, v2);
  return joinShared(union(match$1[0], l2, cmp), v2, union(match$1[1], r2, cmp));
}

function intersect(s1, s2, cmp) {
  if (s1 === undefined) {
    return;
  }
  if (s2 === undefined) {
    return;
  }
  let v1 = s1.v;
  let l1 = s1.l;
  let r1 = s1.r;
  let pres = {
    contents: false
  };
  let match = splitAuxPivot(cmp, s2, v1, pres);
  let ll = intersect(l1, match[0], cmp);
  let rr = intersect(r1, match[1], cmp);
  if (pres.contents) {
    return joinShared(ll, v1, rr);
  } else {
    return concatShared(ll, rr);
  }
}

function diff(s1, s2, cmp) {
  if (s1 === undefined) {
    return s1;
  }
  if (s2 === undefined) {
    return s1;
  }
  let v1 = s1.v;
  let l1 = s1.l;
  let r1 = s1.r;
  let pres = {
    contents: false
  };
  let match = splitAuxPivot(cmp, s2, v1, pres);
  let ll = diff(l1, match[0], cmp);
  let rr = diff(r1, match[1], cmp);
  if (pres.contents) {
    return concatShared(ll, rr);
  } else {
    return joinShared(ll, v1, rr);
  }
}

let empty;

let fromArray = fromArray$1;

let fromSortedArrayUnsafe = fromSortedArrayUnsafe$1;

let isEmpty = isEmpty$1;

let has = has$1;

let subset = subset$1;

let cmp = cmp$1;

let eq = eq$1;

let forEachU = forEach$1;

let forEach = forEach$1;

let reduceU = reduce$1;

let reduce = reduce$1;

let everyU = every$1;

let every = every$1;

let someU = some$1;

let some = some$1;

let keepU = keepShared;

let keep = keepShared;

let partitionU = partitionShared;

let partition = partitionShared;

let size = size$1;

let toList = toList$1;

let toArray = toArray$1;

let minimum = minimum$1;

let minUndefined = minUndefined$1;

let maximum = maximum$1;

let maxUndefined = maxUndefined$1;

let get = get$1;

let getUndefined = getUndefined$1;

let getExn = getOrThrow$1;

let getOrThrow = getOrThrow$1;

let checkInvariantInternal = checkInvariantInternal$1;
/* No side effect */

export { add, checkInvariantInternal, cmp, diff, empty, eq, every, everyU, forEach, forEachU, fromArray, fromSortedArrayUnsafe, get, getExn, getOrThrow, getUndefined, has, intersect, isEmpty, keep, keepU, maxUndefined, maximum, mergeMany, minUndefined, minimum, partition, partitionU, reduce, reduceU, remove, removeMany, size, some, someU, split, subset, toArray, toList, union };
