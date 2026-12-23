//1. Pass by Value (Primitives)
let a = 10;
function passEx(a) {
  a = 20;
  console.log("Inside Function", a); // 20
}
passEx(a);
console.log("Outside Function", a); // 10

let a1 = 10;
let b1 = a1;
a1 = 30;
console.log("a1", a1); // 30
console.log("b1", b1); // 10

//2. Pass by Reference (Objects & Arrays)
let obj = { name: "Alex", age: 25 };
function updateAge(obj) {
  obj.age = 30;
  console.log("Inside Function", obj); // Inside Function { name: 'Alex', age: 30 }
}
console.log(updateAge(obj));
console.log("Outside Function", obj); // Outside Function { name: 'Alex', age: 30 }

//For arr
const arr = ["red", "blue", "green"];
function reAssignArray(arr) {
  arr = ["black", "white"];
  console.log("Inside Function", arr); // Inside Function [ 'black', 'white' ]
}
reAssignArray(arr);
console.log("Outside Function", arr); // Outside Function [ 'red', 'blue', 'green' ]
