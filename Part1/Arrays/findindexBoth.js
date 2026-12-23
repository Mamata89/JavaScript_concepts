/*------find() Example ------*/
//1. Finding a number matching a condition
const numbers = [5, 12, 8, 130, 44];
const res = numbers.find((num) => num > 10);
console.log(res); // 12

//2. Finding an object in an array (most common use case)
const users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" },
];
const user = users.find((user) => user.id === 2);
console.log(user); // { id: 2, name: 'Bob' }

/*-------findIndex() ------*/

//1. Finding a number matching a condition
const num = [5, 12, 8, 130, 44];
const result = num.findIndex((n) => n > 13);
console.log(result); //3 (index)

//2. Finding an object in an array by property
const usersDetails = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" },
];
// const userVal = usersDetails.findIndex((user) => user.name === "Bob");
// console.log(userVal); // 1

const userVal = usersDetails.findIndex((user) => user.name === "Charlie");
console.log(userVal); // 2

//3. When no match is found
const fruits = ["apple", "banana"];
const fruit = fruits.findIndex((fruit) => fruit === "mango");
console.log(fruit); // -1
