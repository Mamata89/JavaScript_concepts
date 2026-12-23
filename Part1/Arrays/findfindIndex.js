//1. Searching an Array of Objects
const users = [
  { id: 101, name: "Alice" },
  { id: 102, name: "Bob" },
  { id: 103, name: "Charlie" },
];

const userFind = users.find((user) => user.id === 102);
console.log(userFind);

const userFindIndexOf = users.findIndex((user) => user.id === 102);
console.log(userFindIndexOf);

// 2. When No Match is Found
const numbers = [10, 20, 30];
const res = numbers.find((num) => num > 50);
console.log(res); // undefined

const res1 = numbers.findIndex((num) => num > 50);
console.log(res1); // -1
