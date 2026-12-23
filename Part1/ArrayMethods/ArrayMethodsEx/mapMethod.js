const numbers = [10, 20, 30, 40, 50];
const res = numbers.map((ele) => ele + 5);
console.log(res); // [ 15, 25, 35, 45, 55 ]

const result = numbers.map((ele) => ele * ele);
console.log(result); // [ 100, 400, 900, 1600, 2500 ]

const arr = [
  { id: 1, name: "John" },
  { id: 2, name: "Alex" },
  { id: 3, name: "Bob" },
];
arr.forEach((ele) => console.log(ele.name)); // John Alex Bob
