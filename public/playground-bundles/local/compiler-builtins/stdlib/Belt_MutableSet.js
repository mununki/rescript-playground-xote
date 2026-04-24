import { min } from './Primitive_int.js';
import { diff as diff$1, intersect as intersect$1, binarySearchBy, union as union$1 } from './Belt_SortArray.js';
import { addMutate, checkInvariantInternal as checkInvariantInternal$1, cmp as cmp$1, copy as copy$1, lengthNode, fillArray, fromSortedArrayAux, eq as eq$1, every as every$1, forEach as forEach$1, fromArray as fromArray$1, fromSortedArrayUnsafe as fromSortedArrayUnsafe$1, get as get$1, getOrThrow as getOrThrow$1, getUndefined as getUndefined$1, has as has$1, keepCopy, maxUndefined as maxUndefined$1, maximum as maximum$1, minUndefined as minUndefined$1, minimum as minimum$1, partitionCopy, reduce as reduce$1, size as size$1, some as some$1, toArray as toArray$1, subset as subset$1, toList as toList$1, balMutate, singleton, removeMinAuxWithRootMutate } from './Belt_internalAVLset.js';
import './Belt_Array.js';
import './Primitive_option.js';

function remove0(nt, x, cmp) {
  let k = nt.v;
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
    } else {
      return r;
    }
  }
  if (c < 0) {
    let l$1 = nt.l;
    if (l$1 !== undefined) {
      nt.l = remove0(l$1, x, cmp);
      return balMutate(nt);
    } else {
      return nt;
    }
  }
  let r$1 = nt.r;
  if (r$1 !== undefined) {
    nt.r = remove0(r$1, x, cmp);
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
  let newRoot = remove0(oldRoot, v, d.cmp);
  if (newRoot !== oldRoot) {
    d.data = newRoot;
    return;
  }
}

function removeMany0(_t, xs, _i, len, cmp) {
  while (true) {
    let i = _i;
    let t = _t;
    if (i >= len) {
      return t;
    }
    let ele = xs[i];
    let u = remove0(t, ele, cmp);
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
  d.data = removeMany0(oldRoot, xs, 0, len, d.cmp);
}

function removeCheck0(nt, x, removed, cmp) {
  let k = nt.v;
  let c = cmp(x, k);
  if (c === 0) {
    removed.contents = true;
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
  if (c < 0) {
    let l$1 = nt.l;
    if (l$1 !== undefined) {
      nt.l = removeCheck0(l$1, x, removed, cmp);
      return balMutate(nt);
    } else {
      return nt;
    }
  }
  let r$1 = nt.r;
  if (r$1 !== undefined) {
    nt.r = removeCheck0(r$1, x, removed, cmp);
    return balMutate(nt);
  } else {
    return nt;
  }
}

function removeCheck(d, v) {
  let oldRoot = d.data;
  if (oldRoot === undefined) {
    return false;
  }
  let removed = {
    contents: false
  };
  let newRoot = removeCheck0(oldRoot, v, removed, d.cmp);
  if (newRoot !== oldRoot) {
    d.data = newRoot;
  }
  return removed.contents;
}

function addCheck0(t, x, added, cmp) {
  if (t !== undefined) {
    let k = t.v;
    let c = cmp(x, k);
    if (c === 0) {
      return t;
    }
    let l = t.l;
    let r = t.r;
    if (c < 0) {
      let ll = addCheck0(l, x, added, cmp);
      t.l = ll;
    } else {
      t.r = addCheck0(r, x, added, cmp);
    }
    return balMutate(t);
  }
  added.contents = true;
  return singleton(x);
}

function addCheck(m, e) {
  let oldRoot = m.data;
  let added = {
    contents: false
  };
  let newRoot = addCheck0(oldRoot, e, added, m.cmp);
  if (newRoot !== oldRoot) {
    m.data = newRoot;
  }
  return added.contents;
}

function add(m, e) {
  let oldRoot = m.data;
  let newRoot = addMutate(m.cmp, oldRoot, e);
  if (newRoot !== oldRoot) {
    m.data = newRoot;
    return;
  }
}

function addArrayMutate(t, xs, cmp) {
  let v = t;
  for (let i = 0, i_finish = xs.length; i < i_finish; ++i) {
    v = addMutate(cmp, v, xs[i]);
  }
  return v;
}

function mergeMany(d, xs) {
  d.data = addArrayMutate(d.data, xs, d.cmp);
}

function make(id) {
  return {
    cmp: id.cmp,
    data: undefined
  };
}

function isEmpty(d) {
  let n = d.data;
  return n === undefined;
}

function minimum(d) {
  return minimum$1(d.data);
}

function minUndefined(d) {
  return minUndefined$1(d.data);
}

function maximum(d) {
  return maximum$1(d.data);
}

function maxUndefined(d) {
  return maxUndefined$1(d.data);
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

function fromSortedArrayUnsafe(xs, id) {
  return {
    cmp: id.cmp,
    data: fromSortedArrayUnsafe$1(xs)
  };
}

function checkInvariantInternal(d) {
  checkInvariantInternal$1(d.data);
}

function fromArray(data, id) {
  let cmp = id.cmp;
  return {
    cmp: cmp,
    data: fromArray$1(data, cmp)
  };
}

function cmp(d0, d1) {
  return cmp$1(d0.data, d1.data, d0.cmp);
}

function eq(d0, d1) {
  return eq$1(d0.data, d1.data, d0.cmp);
}

function get(d, x) {
  return get$1(d.data, x, d.cmp);
}

function getUndefined(d, x) {
  return getUndefined$1(d.data, x, d.cmp);
}

function getOrThrow(d, x) {
  return getOrThrow$1(d.data, x, d.cmp);
}

function split(d, key) {
  let arr = toArray$1(d.data);
  let cmp = d.cmp;
  let i = binarySearchBy(arr, key, cmp);
  let len = arr.length;
  if (i >= 0) {
    return [
      [
        {
          cmp: cmp,
          data: fromSortedArrayAux(arr, 0, i)
        },
        {
          cmp: cmp,
          data: fromSortedArrayAux(arr, i + 1 | 0, (len - i | 0) - 1 | 0)
        }
      ],
      true
    ];
  }
  let next = (-i | 0) - 1 | 0;
  return [
    [
      {
        cmp: cmp,
        data: fromSortedArrayAux(arr, 0, next)
      },
      {
        cmp: cmp,
        data: fromSortedArrayAux(arr, next, len - next | 0)
      }
    ],
    false
  ];
}

function keep(d, p) {
  return {
    cmp: d.cmp,
    data: keepCopy(d.data, p)
  };
}

function partition(d, p) {
  let cmp = d.cmp;
  let match = partitionCopy(d.data, p);
  return [
    {
      cmp: cmp,
      data: match[0]
    },
    {
      cmp: cmp,
      data: match[1]
    }
  ];
}

function subset(a, b) {
  return subset$1(a.data, b.data, a.cmp);
}

function intersect(a, b) {
  let cmp = a.cmp;
  let match = a.data;
  let match$1 = b.data;
  if (match === undefined) {
    return {
      cmp: cmp,
      data: undefined
    };
  }
  if (match$1 === undefined) {
    return {
      cmp: cmp,
      data: undefined
    };
  }
  let sizea = lengthNode(match);
  let sizeb = lengthNode(match$1);
  let totalSize = sizea + sizeb | 0;
  let tmp = new Array(totalSize);
  fillArray(match, 0, tmp);
  fillArray(match$1, sizea, tmp);
  if (cmp(tmp[sizea - 1 | 0], tmp[sizea]) < 0 || cmp(tmp[totalSize - 1 | 0], tmp[0]) < 0) {
    return {
      cmp: cmp,
      data: undefined
    };
  }
  let tmp2 = new Array(min(sizea, sizeb));
  let k = intersect$1(tmp, 0, sizea, tmp, sizea, sizeb, tmp2, 0, cmp);
  return {
    cmp: cmp,
    data: fromSortedArrayAux(tmp2, 0, k)
  };
}

function diff(a, b) {
  let cmp = a.cmp;
  let dataa = a.data;
  let match = b.data;
  if (dataa === undefined) {
    return {
      cmp: cmp,
      data: undefined
    };
  }
  if (match === undefined) {
    return {
      cmp: cmp,
      data: copy$1(dataa)
    };
  }
  let sizea = lengthNode(dataa);
  let sizeb = lengthNode(match);
  let totalSize = sizea + sizeb | 0;
  let tmp = new Array(totalSize);
  fillArray(dataa, 0, tmp);
  fillArray(match, sizea, tmp);
  if (cmp(tmp[sizea - 1 | 0], tmp[sizea]) < 0 || cmp(tmp[totalSize - 1 | 0], tmp[0]) < 0) {
    return {
      cmp: cmp,
      data: copy$1(dataa)
    };
  }
  let tmp2 = new Array(sizea);
  let k = diff$1(tmp, 0, sizea, tmp, sizea, sizeb, tmp2, 0, cmp);
  return {
    cmp: cmp,
    data: fromSortedArrayAux(tmp2, 0, k)
  };
}

function union(a, b) {
  let cmp = a.cmp;
  let dataa = a.data;
  let datab = b.data;
  if (dataa === undefined) {
    return {
      cmp: cmp,
      data: copy$1(datab)
    };
  }
  if (datab === undefined) {
    return {
      cmp: cmp,
      data: copy$1(dataa)
    };
  }
  let sizea = lengthNode(dataa);
  let sizeb = lengthNode(datab);
  let totalSize = sizea + sizeb | 0;
  let tmp = new Array(totalSize);
  fillArray(dataa, 0, tmp);
  fillArray(datab, sizea, tmp);
  if (cmp(tmp[sizea - 1 | 0], tmp[sizea]) < 0) {
    return {
      cmp: cmp,
      data: fromSortedArrayAux(tmp, 0, totalSize)
    };
  }
  let tmp2 = new Array(totalSize);
  let k = union$1(tmp, 0, sizea, tmp, sizea, sizeb, tmp2, 0, cmp);
  return {
    cmp: cmp,
    data: fromSortedArrayAux(tmp2, 0, k)
  };
}

function has(d, x) {
  return has$1(d.data, x, d.cmp);
}

function copy(d) {
  return {
    cmp: d.cmp,
    data: copy$1(d.data)
  };
}

let Int;

let $$String;

let forEachU = forEach;

let reduceU = reduce;

let everyU = every;

let someU = some;

let keepU = keep;

let partitionU = partition;

let getExn = getOrThrow;
/* No side effect */

export { $$String, Int, add, addCheck, checkInvariantInternal, cmp, copy, diff, eq, every, everyU, forEach, forEachU, fromArray, fromSortedArrayUnsafe, get, getExn, getOrThrow, getUndefined, has, intersect, isEmpty, keep, keepU, make, maxUndefined, maximum, mergeMany, minUndefined, minimum, partition, partitionU, reduce, reduceU, remove, removeCheck, removeMany, size, some, someU, split, subset, toArray, toList, union };
