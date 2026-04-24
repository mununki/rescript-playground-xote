import { add as add$1, checkInvariantInternal as checkInvariantInternal$1, cmp as cmp$1, diff as diff$1, eq as eq$1, every as every$1, forEach as forEach$1, fromArray as fromArray$1, fromSortedArrayUnsafe as fromSortedArrayUnsafe$1, get as get$1, getOrThrow as getOrThrow$1, getUndefined as getUndefined$1, has as has$1, intersect as intersect$1, isEmpty as isEmpty$1, keep as keep$1, maxUndefined as maxUndefined$1, maximum as maximum$1, mergeMany as mergeMany$1, minUndefined as minUndefined$1, minimum as minimum$1, partition as partition$1, reduce as reduce$1, remove as remove$1, removeMany as removeMany$1, size as size$1, some as some$1, split as split$1, subset as subset$1, toArray as toArray$1, toList as toList$1, union as union$1 } from './Belt_SetDict.js';
import './Belt_internalAVLset.js';
import './Primitive_int.js';
import './Belt_SortArray.js';
import './Belt_Array.js';
import './Primitive_option.js';

function fromArray(data, id) {
  let cmp = id.cmp;
  return {
    cmp: cmp,
    data: fromArray$1(data, cmp)
  };
}

function remove(m, e) {
  let data = m.data;
  let cmp = m.cmp;
  let newData = remove$1(data, e, cmp);
  if (newData === data) {
    return m;
  } else {
    return {
      cmp: cmp,
      data: newData
    };
  }
}

function add(m, e) {
  let data = m.data;
  let cmp = m.cmp;
  let newData = add$1(data, e, cmp);
  if (newData === data) {
    return m;
  } else {
    return {
      cmp: cmp,
      data: newData
    };
  }
}

function mergeMany(m, e) {
  let cmp = m.cmp;
  return {
    cmp: cmp,
    data: mergeMany$1(m.data, e, cmp)
  };
}

function removeMany(m, e) {
  let cmp = m.cmp;
  return {
    cmp: cmp,
    data: removeMany$1(m.data, e, cmp)
  };
}

function union(m, n) {
  let cmp = m.cmp;
  return {
    cmp: cmp,
    data: union$1(m.data, n.data, cmp)
  };
}

function intersect(m, n) {
  let cmp = m.cmp;
  return {
    cmp: cmp,
    data: intersect$1(m.data, n.data, cmp)
  };
}

function diff(m, n) {
  let cmp = m.cmp;
  return {
    cmp: cmp,
    data: diff$1(m.data, n.data, cmp)
  };
}

function subset(m, n) {
  let cmp = m.cmp;
  return subset$1(m.data, n.data, cmp);
}

function split(m, e) {
  let cmp = m.cmp;
  let match = split$1(m.data, e, cmp);
  let match$1 = match[0];
  return [
    [
      {
        cmp: cmp,
        data: match$1[0]
      },
      {
        cmp: cmp,
        data: match$1[1]
      }
    ],
    match[1]
  ];
}

function make(id) {
  return {
    cmp: id.cmp,
    data: undefined
  };
}

function isEmpty(m) {
  return isEmpty$1(m.data);
}

function cmp(m, n) {
  let cmp$1$1 = m.cmp;
  return cmp$1(m.data, n.data, cmp$1$1);
}

function eq(m, n) {
  return eq$1(m.data, n.data, m.cmp);
}

function forEach(m, f) {
  forEach$1(m.data, f);
}

function reduce(m, acc, f) {
  return reduce$1(m.data, acc, f);
}

function every(m, f) {
  return every$1(m.data, f);
}

function some(m, f) {
  return some$1(m.data, f);
}

function keep(m, f) {
  return {
    cmp: m.cmp,
    data: keep$1(m.data, f)
  };
}

function partition(m, f) {
  let match = partition$1(m.data, f);
  let cmp = m.cmp;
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

function size(m) {
  return size$1(m.data);
}

function toList(m) {
  return toList$1(m.data);
}

function toArray(m) {
  return toArray$1(m.data);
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

function get(m, e) {
  return get$1(m.data, e, m.cmp);
}

function getUndefined(m, e) {
  return getUndefined$1(m.data, e, m.cmp);
}

function getOrThrow(m, e) {
  return getOrThrow$1(m.data, e, m.cmp);
}

function has(m, e) {
  return has$1(m.data, e, m.cmp);
}

function fromSortedArrayUnsafe(xs, id) {
  return {
    cmp: id.cmp,
    data: fromSortedArrayUnsafe$1(xs)
  };
}

function getData(m) {
  return m.data;
}

function getId(m) {
  let cmp = m.cmp;
  return {
    cmp: cmp
  };
}

function packIdData(id, data) {
  return {
    cmp: id.cmp,
    data: data
  };
}

function checkInvariantInternal(d) {
  checkInvariantInternal$1(d.data);
}

let Int;

let $$String;

let Dict;

let forEachU = forEach;

let reduceU = reduce;

let everyU = every;

let someU = some;

let keepU = keep;

let partitionU = partition;

let getExn = getOrThrow;
/* No side effect */

export { $$String, Dict, Int, add, checkInvariantInternal, cmp, diff, eq, every, everyU, forEach, forEachU, fromArray, fromSortedArrayUnsafe, get, getData, getExn, getId, getOrThrow, getUndefined, has, intersect, isEmpty, keep, keepU, make, maxUndefined, maximum, mergeMany, minUndefined, minimum, packIdData, partition, partitionU, reduce, reduceU, remove, removeMany, size, some, someU, split, subset, toArray, toList, union };
