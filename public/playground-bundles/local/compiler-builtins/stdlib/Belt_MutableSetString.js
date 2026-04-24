import { min } from './Primitive_int.js';
import { checkInvariantInternal as checkInvariantInternal$1, copy as copy$1, lengthNode, fillArray, fromSortedArrayAux, every as every$1, forEach as forEach$1, fromSortedArrayUnsafe as fromSortedArrayUnsafe$1, keepCopy, maxUndefined as maxUndefined$1, maximum as maximum$1, minUndefined as minUndefined$1, minimum as minimum$1, partitionCopy, reduce as reduce$1, size as size$1, some as some$1, toArray as toArray$1, toList as toList$1, balMutate, singleton, removeMinAuxWithRootMutate } from './Belt_internalAVLset.js';
import { diff as diff$1, intersect as intersect$1, binarySearch, union as union$1 } from './Belt_SortArrayString.js';
import { addMutate, cmp as cmp$1, eq as eq$1, fromArray as fromArray$1, get as get$1, getOrThrow as getOrThrow$1, getUndefined as getUndefined$1, has as has$1, subset as subset$1 } from './Belt_internalSetString.js';
import './Belt_SortArray.js';
import './Belt_Array.js';
import './Primitive_option.js';

function remove0(nt, x) {
  let k = nt.v;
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
      nt.l = remove0(l$1, x);
      return balMutate(nt);
    } else {
      return nt;
    }
  }
  let r$1 = nt.r;
  if (r$1 !== undefined) {
    nt.r = remove0(r$1, x);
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
  let newRoot = remove0(oldRoot, v);
  if (newRoot !== oldRoot) {
    d.data = newRoot;
    return;
  }
}

function removeMany0(_t, xs, _i, len) {
  while (true) {
    let i = _i;
    let t = _t;
    if (i >= len) {
      return t;
    }
    let ele = xs[i];
    let u = remove0(t, ele);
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
  d.data = removeMany0(oldRoot, xs, 0, len);
}

function removeCheck0(nt, x, removed) {
  let k = nt.v;
  if (x === k) {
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
  if (x < k) {
    let l$1 = nt.l;
    if (l$1 !== undefined) {
      nt.l = removeCheck0(l$1, x, removed);
      return balMutate(nt);
    } else {
      return nt;
    }
  }
  let r$1 = nt.r;
  if (r$1 !== undefined) {
    nt.r = removeCheck0(r$1, x, removed);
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
  let newRoot = removeCheck0(oldRoot, v, removed);
  if (newRoot !== oldRoot) {
    d.data = newRoot;
  }
  return removed.contents;
}

function addCheck0(t, x, added) {
  if (t !== undefined) {
    let k = t.v;
    if (x === k) {
      return t;
    }
    let l = t.l;
    let r = t.r;
    if (x < k) {
      let ll = addCheck0(l, x, added);
      t.l = ll;
    } else {
      t.r = addCheck0(r, x, added);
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
  let newRoot = addCheck0(oldRoot, e, added);
  if (newRoot !== oldRoot) {
    m.data = newRoot;
  }
  return added.contents;
}

function add(d, k) {
  let oldRoot = d.data;
  let v = addMutate(oldRoot, k);
  if (v !== oldRoot) {
    d.data = v;
    return;
  }
}

function addArrayMutate(t, xs) {
  let v = t;
  for (let i = 0, i_finish = xs.length; i < i_finish; ++i) {
    v = addMutate(v, xs[i]);
  }
  return v;
}

function mergeMany(d, arr) {
  d.data = addArrayMutate(d.data, arr);
}

function make() {
  return {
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

function fromSortedArrayUnsafe(xs) {
  return {
    data: fromSortedArrayUnsafe$1(xs)
  };
}

function checkInvariantInternal(d) {
  checkInvariantInternal$1(d.data);
}

function fromArray(xs) {
  return {
    data: fromArray$1(xs)
  };
}

function cmp(d0, d1) {
  return cmp$1(d0.data, d1.data);
}

function eq(d0, d1) {
  return eq$1(d0.data, d1.data);
}

function get(d, x) {
  return get$1(d.data, x);
}

function getUndefined(d, x) {
  return getUndefined$1(d.data, x);
}

function getOrThrow(d, x) {
  return getOrThrow$1(d.data, x);
}

function split(d, key) {
  let arr = toArray$1(d.data);
  let i = binarySearch(arr, key);
  let len = arr.length;
  if (i >= 0) {
    return [
      [
        {
          data: fromSortedArrayAux(arr, 0, i)
        },
        {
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
        data: fromSortedArrayAux(arr, 0, next)
      },
      {
        data: fromSortedArrayAux(arr, next, len - next | 0)
      }
    ],
    false
  ];
}

function keep(d, p) {
  return {
    data: keepCopy(d.data, p)
  };
}

function partition(d, p) {
  let match = partitionCopy(d.data, p);
  return [
    {
      data: match[0]
    },
    {
      data: match[1]
    }
  ];
}

function subset(a, b) {
  return subset$1(a.data, b.data);
}

function intersect(dataa, datab) {
  let dataa$1 = dataa.data;
  let datab$1 = datab.data;
  if (dataa$1 === undefined) {
    return {
      data: undefined
    };
  }
  if (datab$1 === undefined) {
    return {
      data: undefined
    };
  }
  let sizea = lengthNode(dataa$1);
  let sizeb = lengthNode(datab$1);
  let totalSize = sizea + sizeb | 0;
  let tmp = new Array(totalSize);
  fillArray(dataa$1, 0, tmp);
  fillArray(datab$1, sizea, tmp);
  if (tmp[sizea - 1 | 0] < tmp[sizea] || tmp[totalSize - 1 | 0] < tmp[0]) {
    return {
      data: undefined
    };
  }
  let tmp2 = new Array(min(sizea, sizeb));
  let k = intersect$1(tmp, 0, sizea, tmp, sizea, sizeb, tmp2, 0);
  return {
    data: fromSortedArrayAux(tmp2, 0, k)
  };
}

function diff(dataa, datab) {
  let dataa$1 = dataa.data;
  let datab$1 = datab.data;
  if (dataa$1 === undefined) {
    return {
      data: undefined
    };
  }
  if (datab$1 === undefined) {
    return {
      data: copy$1(dataa$1)
    };
  }
  let sizea = lengthNode(dataa$1);
  let sizeb = lengthNode(datab$1);
  let totalSize = sizea + sizeb | 0;
  let tmp = new Array(totalSize);
  fillArray(dataa$1, 0, tmp);
  fillArray(datab$1, sizea, tmp);
  if (tmp[sizea - 1 | 0] < tmp[sizea] || tmp[totalSize - 1 | 0] < tmp[0]) {
    return {
      data: copy$1(dataa$1)
    };
  }
  let tmp2 = new Array(sizea);
  let k = diff$1(tmp, 0, sizea, tmp, sizea, sizeb, tmp2, 0);
  return {
    data: fromSortedArrayAux(tmp2, 0, k)
  };
}

function union(dataa, datab) {
  let dataa$1 = dataa.data;
  let datab$1 = datab.data;
  if (dataa$1 === undefined) {
    return {
      data: copy$1(datab$1)
    };
  }
  if (datab$1 === undefined) {
    return {
      data: copy$1(dataa$1)
    };
  }
  let sizea = lengthNode(dataa$1);
  let sizeb = lengthNode(datab$1);
  let totalSize = sizea + sizeb | 0;
  let tmp = new Array(totalSize);
  fillArray(dataa$1, 0, tmp);
  fillArray(datab$1, sizea, tmp);
  if (tmp[sizea - 1 | 0] < tmp[sizea]) {
    return {
      data: fromSortedArrayAux(tmp, 0, totalSize)
    };
  }
  let tmp2 = new Array(totalSize);
  let k = union$1(tmp, 0, sizea, tmp, sizea, sizeb, tmp2, 0);
  return {
    data: fromSortedArrayAux(tmp2, 0, k)
  };
}

function has(d, x) {
  return has$1(d.data, x);
}

function copy(d) {
  return {
    data: copy$1(d.data)
  };
}

let forEachU = forEach;

let reduceU = reduce;

let everyU = every;

let someU = some;

let keepU = keep;

let partitionU = partition;

let getExn = getOrThrow;
/* No side effect */

export { add, addCheck, checkInvariantInternal, cmp, copy, diff, eq, every, everyU, forEach, forEachU, fromArray, fromSortedArrayUnsafe, get, getExn, getOrThrow, getUndefined, has, intersect, isEmpty, keep, keepU, make, maxUndefined, maximum, mergeMany, minUndefined, minimum, partition, partitionU, reduce, reduceU, remove, removeCheck, removeMany, size, some, someU, split, subset, toArray, toList, union };
