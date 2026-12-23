//Function declaration
function greet(name) {
  return `${name}`;
}
console.log(greet("Mamata")); // Mamata

// Function Expression
var sum = function (a, b) {
  return a + b;
};
console.log(sum(10, 20)); // 30

//Arraow Function
const name = (name) => {
  return name;
};
console.log(name("mamata moger"));

//Anonymous Function
setTimeout(function () {
  console.log("Executed laterr");
}, 1000);

//IIFE
(function () {
  console.log("Function Execution Immediately");
})();

//Hoisting
/*-----Function Declaratino are hoisted-----*/
sayHello();
function sayHello() {
  console.log("Function Decalartion are hoisted"); // are hoisted
}
/*--------Function Expression are not hoisted------------*/
// sayHi(); //  sayHi is not a function     => var is hoisted as undefined   => ERROR
var sayHi = () => console.log("Function Expression are not hoisted");
