// var name = "Mamata";

// function greet() {
//   console.log("Inside Function", name);
// }
// greet();
// console.log("Outside Function", name);

// {
//   console.log("Inside Block", name);
// }
// // window.name; // "MAmata"  // for let error

// {
//   let str = "Peter";
//   console.log(str); //Peter
// }
// // console.log(str);  // Error

// {
//   var str = "Peter";
//   console.log(str); //Peter
// }
// console.log(str); // Peter

// function Example() {
//   if (true) {
//     var a = 10;
//     let b = 20;
//   }
//   console.log(a); // 10
//   // console.log(b);
// }

// Example();
// let globalVar = "I am a global variable";
// function outerFunc() {
//   let outerVar = "It is Outer Variable";

//   function innervar() {
//     let innerVar = "It is inner variable";
//     console.log(innerVar);
//     console.log(outerVar);
//   }
//   innervar();
// }
// outerFunc();
// console.log(globalVar);

// var count = 10;
// function outerCount() {
//   var count = 20;
//   function inner() {
//     var count = 30;
//     console.log("Inner count", count); // 30
//   }

//   inner();
//   console.log("outer count", count); // 20
// }

// outerCount();
// console.log("Global Count", count); //10

// let message = "I am a outer function";
// function disp() {
//   let message = "I am a inner function";
//   console.log(message);
// }
// disp();
// console.log(message);

// for (var i = 0; i < 5; i++) {
//   console.log("Inside for loop i value", i); //  0 1 2 3 4
// }
// console.log("Outside for loop", i); // Outside for loop 5 (displayed once )

for (let i = 0; i < 5; i++) {
  console.log("Inside for loop", i); // 0 1 2 3 4
}
// console.log("Outside for loop", i); // Error : cann not acces outsdie  => block scope
