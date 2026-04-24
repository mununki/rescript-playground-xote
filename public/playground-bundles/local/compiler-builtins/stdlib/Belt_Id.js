function MakeComparable(M) {
  return M;
}

function comparable(cmp) {
  return {
    cmp: cmp
  };
}

function MakeHashable(M) {
  return M;
}

function hashable(hash, eq) {
  return {
    hash: hash,
    eq: eq
  };
}

let MakeComparableU = MakeComparable;

let comparableU = comparable;

let MakeHashableU = MakeHashable;

let hashableU = hashable;
/* No side effect */

export { MakeComparable, MakeComparableU, MakeHashable, MakeHashableU, comparable, comparableU, hashable, hashableU };
