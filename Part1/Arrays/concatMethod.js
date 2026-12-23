//Original array not chamges
// 1. Array concat()
const fruits = ["apple", "banana"];
const veggies = ["carrot", "spinach"];

const food = fruits.concat(veggies);

console.log(fruits); // [ 'apple', 'banana' ]
console.log(veggies); // [ 'carrot', 'spinach' ]
console.log(food); //[ 'apple', 'banana', 'carrot', 'spinach' ]

//2. String concat()
const greeting = "Hello";
const target = "World";

const dest = greeting.concat(target);
console.log(dest); // HelloWorld

const n1 = [10, 20];
const n2 = [30, 40];
console.log(n1.concat(n2)); //[ 10, 20, 30, 40 ]
console.log(n1); // [ 10, 20 ]
console.log(n2); // [ 30, 40 ]
