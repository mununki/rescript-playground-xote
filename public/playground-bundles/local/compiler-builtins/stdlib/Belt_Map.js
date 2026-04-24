import { checkInvariantInternal as checkInvariantInternal$1, cmp as cmp$1, eq as eq$1, every as every$1, findFirstBy as findFirstBy$1, forEach as forEach$1, fromArray as fromArray$1, get as get$1, getOrThrow as getOrThrow$1, getUndefined as getUndefined$1, getWithDefault as getWithDefault$1, has as has$1, isEmpty as isEmpty$1, keep as keep$1, keysToArray as keysToArray$1, map as map$1, mapWithKey as mapWithKey$1, maxKey as maxKey$1, maxKeyUndefined as maxKeyUndefined$1, maxUndefined as maxUndefined$1, maximum as maximum$1, merge as merge$1, mergeMany as mergeMany$1, minKey as minKey$1, minKeyUndefined as minKeyUndefined$1, minUndefined as minUndefined$1, minimum as minimum$1, partition as partition$1, reduce as reduce$1, remove as remove$1, removeMany as removeMany$1, set as set$1, size as size$1, some as some$1, split as split$1, toArray as toArray$1, toList as toList$1, update as update$1, valuesToArray as valuesToArray$1 } from './Belt_MapDict.js';
import './Primitive_option.js';
import './Belt_internalAVLtree.js';
import './Primitive_int.js';
import './Belt_SortArray.js';
import './Belt_Array.js';

function fromArray(data, id) {
  let cmp = id.cmp;
  return {
    cmp: cmp,
    data: fromArray$1(data, cmp)
  };
}

function remove(m, x) {
  let odata = m.data;
  let cmp = m.cmp;
  let newData = remove$1(odata, x, cmp);
  if (newData === odata) {
    return m;
  } else {
    return {
      cmp: cmp,
      data: newData
    };
  }
}

function removeMany(m, x) {
  let cmp = m.cmp;
  let newData = removeMany$1(m.data, x, cmp);
  return {
    cmp: cmp,
    data: newData
  };
}

function set(m, key, d) {
  let cmp = m.cmp;
  return {
    cmp: cmp,
    data: set$1(m.data, key, d, cmp)
  };
}

function mergeMany(m, e) {
  let cmp = m.cmp;
  return {
    cmp: cmp,
    data: mergeMany$1(m.data, e, cmp)
  };
}

function update(m, key, f) {
  let cmp = m.cmp;
  return {
    cmp: cmp,
    data: update$1(m.data, key, f, cmp)
  };
}

function split(m, x) {
  let cmp = m.cmp;
  let match = split$1(m.data, x, cmp);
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

function merge(s1, s2, f) {
  let cmp = s1.cmp;
  return {
    cmp: cmp,
    data: merge$1(s1.data, s2.data, f, cmp)
  };
}

function make(id) {
  return {
    cmp: id.cmp,
    data: undefined
  };
}

function isEmpty(map) {
  return isEmpty$1(map.data);
}

function findFirstBy(m, f) {
  return findFirstBy$1(m.data, f);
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

function partition(m, p) {
  let cmp = m.cmp;
  let match = partition$1(m.data, p);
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

function size(map) {
  return size$1(map.data);
}

function toList(map) {
  return toList$1(map.data);
}

function toArray(m) {
  return toArray$1(m.data);
}

function keysToArray(m) {
  return keysToArray$1(m.data);
}

function valuesToArray(m) {
  return valuesToArray$1(m.data);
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

function get(map, x) {
  return get$1(map.data, x, map.cmp);
}

function getUndefined(map, x) {
  return getUndefined$1(map.data, x, map.cmp);
}

function getWithDefault(map, x, def) {
  return getWithDefault$1(map.data, x, def, map.cmp);
}

function getOrThrow(map, x) {
  return getOrThrow$1(map.data, x, map.cmp);
}

function has(map, x) {
  return has$1(map.data, x, map.cmp);
}

function checkInvariantInternal(m) {
  checkInvariantInternal$1(m.data);
}

function eq(m1, m2, veq) {
  return eq$1(m1.data, m2.data, m1.cmp, veq);
}

function cmp(m1, m2, vcmp) {
  return cmp$1(m1.data, m2.data, m1.cmp, vcmp);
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

let Int;

let $$String;

let Dict;

let cmpU = cmp;

let eqU = eq;

let findFirstByU = findFirstBy;

let forEachU = forEach;

let reduceU = reduce;

let everyU = every;

let someU = some;

let getExn = getOrThrow;

let updateU = update;

let mergeU = merge;

let keepU = keep;

let partitionU = partition;

let mapU = map;

let mapWithKeyU = mapWithKey;
/* No side effect */

export { $$String, Dict, Int, checkInvariantInternal, cmp, cmpU, eq, eqU, every, everyU, findFirstBy, findFirstByU, forEach, forEachU, fromArray, get, getData, getExn, getId, getOrThrow, getUndefined, getWithDefault, has, isEmpty, keep, keepU, keysToArray, make, map, mapU, mapWithKey, mapWithKeyU, maxKey, maxKeyUndefined, maxUndefined, maximum, merge, mergeMany, mergeU, minKey, minKeyUndefined, minUndefined, minimum, packIdData, partition, partitionU, reduce, reduceU, remove, removeMany, set, size, some, someU, split, toArray, toList, update, updateU, valuesToArray };
