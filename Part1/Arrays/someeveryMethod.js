/*----some() ------*/
//1. Checking primitives (numbers, strings)
const numbers = [1, 3, 5, 8, 9];
const res = numbers.some((val) => val % 2 === 0);
console.log(res); // true
const res1 = numbers.some((num) => num > 10);
console.log(res1); // false

/*----every()-----*/
//2. Checking an array of objects
const users = [
  { name: "Aarav", role: "user" },
  { name: "Priya", role: "admin" },
  { name: "Rohan", role: "user" },
];
const userDet = users.some((user) => user.role === "admin");
console.log(userDet); // true

const userDet1 = users.some((user) => user.name === "mamata");
console.log(userDet1); // false

//
const isBelowThrshold = function (num) {
  return num > 10;
};
const arr1 = [10, 2, 80, 3, 56, 90];
console.log("every", arr1.every(isBelowThrshold)); // false
