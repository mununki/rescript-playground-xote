function fromString(i) {
  let i$1 = parseFloat(i);
  if (isNaN(i$1)) {
    return;
  } else {
    return i$1;
  }
}
/* No side effect */

export { fromString };
