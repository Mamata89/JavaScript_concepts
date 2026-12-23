// + Operator

const n1 = 10,
  n2 = 20;
console.log(n1 + n2); //30

console.log(typeof ("5" + 5), "5" + 5); // string 55
console.log("5" + 2 + 3); // "523"
console.log(2 + 4 + "5"); // "65"
console.log(2 + 1 + "5" + 4 + 5); // "3545"
console.log("5" + (2 + 3)); // "55"

console.log(Number("5") + 2 + 3); //10

console.log(-0 === 0); // true

console.log(typeof undefined); //undefined
console.log(typeof null); // object

const a1 = "15";
console.log(a1 > 10); //true
console.log(a1 < 12); // false

console.log(a1 == 15); // true
console.log(a1 === 15); // false
console.log(Number(a1) === 15); // true
