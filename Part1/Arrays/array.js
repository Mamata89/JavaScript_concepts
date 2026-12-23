const players = ["Sachin", "Dravid", "Yuvraj", "Kohli"];

console.log(players[0]);
console.log(players[3]);

console.log(typeof players); // object
console.log(Array.isArray(players)); // true

const mixedArray = ["sachin", true, 54.7, 28.8, [100, 60, 40]];

const list = ["a", "b", "c", "d"];
console.log(list[1]); // b
console.log(list.indexOf("b")); //1

//Adding Items
list.concat(["x", "y"]); // Immutable
console.log(list); // not added

list.push("m"); //Mutable
console.log(list.unshift("n"));
console.log(list); //[ 'n', 'a', 'b', 'c', 'd', 'm' ]  // "n"  is added at the begginning

list.splice(2, 0, "x");
console.log(list); // //[ 'n', 'a','x', 'b', 'c', 'd', 'm' ]  // In 2nd index "x" is added

//Deleting Items
list.pop();
console.log(list); // [ 'n', 'a', 'x', 'b', 'c', 'd'  ] // "m" is removed fromn last

list.shift();
console.log(list); // [ 'a', 'x', 'b', 'c', 'd' ]  // "a" is removed from first

list.splice(2, 1);
console.log(list); // [ 'a', 'x',  'c', 'd' ]  // 2 index value is removed

//Subsets

//Immutable
const fruits = ["orange", "grapes", "mango", "apple", "banana"];
//fruits.slice(0, 1);
console.log(fruits.slice(0, 1)); // [ 'orange' ]
console.log(fruits); // [ 'orange', 'grapes', 'mango', 'apple', 'banana' ]
