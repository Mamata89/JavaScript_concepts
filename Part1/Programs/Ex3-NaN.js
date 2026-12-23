console.log(NaN == NaN); // false
console.log(Number.NaN == NaN); /// false

console.log(isNaN(NaN)); // true
console.log(isNaN(Number.NaN)); // true
console.log(Number.isNaN(NaN)); // true

function valueIsNaN(v) {
  return v !== v;
}
console.log(valueIsNaN(1)); // false
console.log(1 !== 1); // false

console.log(valueIsNaN(NaN)); // true
console.log(NaN !== NaN); // true
console.log(NaN == NaN); // false

console.log(valueIsNaN(Number.NaN)); // true
console.log(Number.NaN == Number.NaN); // false
console.log(Number.NaN !== Number.NaN); // true

console.log(isNaN("HEllo")); // true => bcz isHEllo is not a number
console.log(isNaN(1)); // false  => bcz 1 is number so not NaN
console.log(Number.isNaN("Hello")); // false;

// Some Array Method cannot find NaN
const arr = [2, 4, NaN, 30];
console.log(arr.indexOf(NaN)); // -1  => false
console.log(arr.includes(NaN)); // true
// const res = arr.findIndex((n) => Number.isNaN(n)); // 2
// console.log(res);

const res = arr.findIndex((n) => isNaN(n)); // 2
console.log(res);

console.log(NaN != null); // true
console.log(NaN != undefined); // true
console.log(NaN != true); // true
console.log(NaN != false); // true
console.log(NaN != ""); // true
