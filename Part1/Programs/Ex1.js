function MathProblem() {
  let val = Math.floor(4 + Math.ceil(3 - 6) + Math.abs(3.9));
  return val;
}
// console.log(MathProblem());

/*--------Default Parameer-----------------*/
function defaultParam(a, b, c) {
  console.log(a, b, c);
  if (b === undefined) {
    b = 3;
  }
  if (c === undefined) {
    c = 10;
  }
  //   console.log(a * b * c);
}
defaultParam(10);

//Random Number Range
function between(min, max) {
  let randomVal = Math.random();
  console.log("randomVal", randomVal);
  return Math.floor(randomVal + (max - min + 1) + min);
}

console.log(between(10, 100));

let val = 10.6;
let value = -10.78;
//Math.round()
console.log(Math.round(val)); // 11
Math.floor();
console.log(Math.floor(val)); // 10
//Math.ceil()
console.log(Math.ceil(val)); // 11
//Math.abs()
console.log(Math.abs(value));

const age = 21;
const temp = 26.4;
console.log(typeof age, typeof temp); // number number

// console.log(temp.round()); // TypeError: temp.round is not a function

let tempVal = 26.8;
console.log(Math.round(tempVal)); // 27
console.log(Math.floor(tempVal)); // 26
console.log(Math.ceil(tempVal)); // 27

const numbers = [];
numbers.push(10, 20, 30);
console.log(numbers);

console.log(Math.min(10, 28, 1, 7)); // 1
console.log(Math.max(30, 25, 2, 6, 60)); // 60

console.log(Math.min([20, 3, 5, 7])); // Nan // cannot pass an array
