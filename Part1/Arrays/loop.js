const fruits = ["apple", "grapes", "orange", "banana", "mango"];
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]); // apple grapes orange banana mango
}

fruits.forEach((fruit) => {
  console.log("forEach", fruit);
});

const num = [1, 2, 3, 4, 5];
let sum = 0;
num.forEach((ele) => {
  5;
  sum = sum + ele;
});
console.log(sum); //15

const str = "js,py,react";
console.log(str.split(",")); // [ 'js', 'py', 'react' ]
