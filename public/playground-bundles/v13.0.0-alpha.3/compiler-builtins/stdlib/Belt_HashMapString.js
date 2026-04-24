import { hash_final_mix, hash_mix_string } from './Primitive_hash.js';
import { some } from './Primitive_option.js';
import { copy as copy$1, forEach as forEach$1, getBucketHistogram as getBucketHistogram$1, keepMapInPlace as keepMapInPlace$1, keysToArray as keysToArray$1, logStats as logStats$1, reduce as reduce$1, toArray as toArray$1, valuesToArray as valuesToArray$1 } from './Belt_internalBuckets.js';
import { clear as clear$1, isEmpty as isEmpty$1, make as make$1 } from './Belt_internalBucketsType.js';
import './Belt_Array.js';
import './Primitive_int.js';

function copyBucketReHash(h_buckets, ndata_tail, _old_bucket) {
  while (true) {
    let old_bucket = _old_bucket;
    if (old_bucket === undefined) {
      return;
    }
    let nidx = hash_final_mix(hash_mix_string(0, old_bucket.key)) & (h_buckets.length - 1 | 0);
    let tail = ndata_tail[nidx];
    if (tail !== undefined) {
      tail.next = old_bucket;
    } else {
      h_buckets[nidx] = old_bucket;
    }
    ndata_tail[nidx] = old_bucket;
    _old_bucket = old_bucket.next;
    continue;
  }}

function replaceInBucket(key, info, _cell) {
  while (true) {
    let cell = _cell;
    if (cell.key === key) {
      cell.value = info;
      return false;
    }
    let cell$1 = cell.next;
    if (cell$1 === undefined) {
      return true;
    }
    _cell = cell$1;
    continue;
  }}

function set(h, key, value) {
  let h_buckets = h.buckets;
  let buckets_len = h_buckets.length;
  let i = hash_final_mix(hash_mix_string(0, key)) & (buckets_len - 1 | 0);
  let l = h_buckets[i];
  if (l !== undefined) {
    if (replaceInBucket(key, value, l)) {
      h_buckets[i] = {
        key: key,
        value: value,
        next: l
      };
      h.size = h.size + 1 | 0;
    }
  } else {
    h_buckets[i] = {
      key: key,
      value: value,
      next: undefined
    };
    h.size = h.size + 1 | 0;
  }
  if (h.size > (buckets_len << 1)) {
    let odata = h.buckets;
    let osize = odata.length;
    let nsize = (osize << 1);
    if (nsize < osize) {
      return;
    }
    let h_buckets$1 = new Array(nsize);
    let ndata_tail = new Array(nsize);
    h.buckets = h_buckets$1;
    for (let i$1 = 0; i$1 < osize; ++i$1) {
      copyBucketReHash(h_buckets$1, ndata_tail, odata[i$1]);
    }
    for (let i$2 = 0; i$2 < nsize; ++i$2) {
      let tail = ndata_tail[i$2];
      if (tail !== undefined) {
        tail.next = undefined;
      }
    }
    return;
  }
}

function remove(h, key) {
  let h_buckets = h.buckets;
  let i = hash_final_mix(hash_mix_string(0, key)) & (h_buckets.length - 1 | 0);
  let bucket = h_buckets[i];
  if (bucket !== undefined) {
    if (bucket.key === key) {
      h_buckets[i] = bucket.next;
      h.size = h.size - 1 | 0;
      return;
    } else {
      let _prec = bucket;
      let _buckets = bucket.next;
      while (true) {
        let buckets = _buckets;
        let prec = _prec;
        if (buckets === undefined) {
          return;
        }
        let cell_next = buckets.next;
        if (buckets.key === key) {
          prec.next = cell_next;
          h.size = h.size - 1 | 0;
          return;
        }
        _buckets = cell_next;
        _prec = buckets;
        continue;
      }    }
  }
}

function get(h, key) {
  let h_buckets = h.buckets;
  let nid = hash_final_mix(hash_mix_string(0, key)) & (h_buckets.length - 1 | 0);
  let cell1 = h_buckets[nid];
  if (cell1 === undefined) {
    return;
  }
  if (key === cell1.key) {
    return some(cell1.value);
  }
  let cell2 = cell1.next;
  if (cell2 === undefined) {
    return;
  }
  if (key === cell2.key) {
    return some(cell2.value);
  }
  let cell3 = cell2.next;
  if (cell3 !== undefined) {
    if (key === cell3.key) {
      return some(cell3.value);
    } else {
      let _buckets = cell3.next;
      while (true) {
        let buckets = _buckets;
        if (buckets === undefined) {
          return;
        }
        if (key === buckets.key) {
          return some(buckets.value);
        }
        _buckets = buckets.next;
        continue;
      }    }
  }
}

function has(h, key) {
  let h_buckets = h.buckets;
  let nid = hash_final_mix(hash_mix_string(0, key)) & (h_buckets.length - 1 | 0);
  let bucket = h_buckets[nid];
  if (bucket !== undefined) {
    let _cell = bucket;
    while (true) {
      let cell = _cell;
      if (cell.key === key) {
        return true;
      }
      let nextCell = cell.next;
      if (nextCell === undefined) {
        return false;
      }
      _cell = nextCell;
      continue;
    }  } else {
    return false;
  }
}

function make(hintSize) {
  return make$1(undefined, undefined, hintSize);
}

function size(h) {
  return h.size;
}

function fromArray(arr) {
  let len = arr.length;
  let v = make$1(undefined, undefined, len);
  for (let i = 0; i < len; ++i) {
    let match = arr[i];
    set(v, match[0], match[1]);
  }
  return v;
}

function mergeMany(h, arr) {
  let len = arr.length;
  for (let i = 0; i < len; ++i) {
    let match = arr[i];
    set(h, match[0], match[1]);
  }
}

let clear = clear$1;

let isEmpty = isEmpty$1;

let copy = copy$1;

let forEachU = forEach$1;

let forEach = forEach$1;

let reduceU = reduce$1;

let reduce = reduce$1;

let keepMapInPlaceU = keepMapInPlace$1;

let keepMapInPlace = keepMapInPlace$1;

let toArray = toArray$1;

let keysToArray = keysToArray$1;

let valuesToArray = valuesToArray$1;

let getBucketHistogram = getBucketHistogram$1;

let logStats = logStats$1;
/* No side effect */

export { clear, copy, forEach, forEachU, fromArray, get, getBucketHistogram, has, isEmpty, keepMapInPlace, keepMapInPlaceU, keysToArray, logStats, make, mergeMany, reduce, reduceU, remove, set, size, toArray, valuesToArray };
