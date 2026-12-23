//Mutable
const list = ["a", "b", "c", "d"];
list.push("x");
console.log(list); // [ 'a', 'b', 'c', 'd', 'x' ]
list.unshift("y");
console.log(list); // [ 'y', 'a', 'b', 'c', 'd', 'x' ]

list.pop();
console.log(list); // [ 'y', 'a', 'b', 'c', 'd' ]

list.shift();
console.log(list); // [ 'a', 'b', 'c', 'd' ]

list.splice(2, 0, "apple");
console.log(list); // [ 'a', 'b', 'apple', 'c', 'd' ]   =>adding "apple" 2nd index and replacing

list.splice(2, 1, "orange");
console.log(list); //  // [ 'a', 'b', 'orange', 'c', 'd' ]   => replacing apple with orange

list.splice(2, 2, "mango");
console.log(list); // [ 'a', 'b', 'mango', 'd' ]   => 2 items deleted added only mango

list.splice(2, 1, "x"); // [ 'a', 'b', 'x', 'd' ]
console.log(list);

list.splice(2, 0, "y"); // [ 'a', 'b', 'y', 'x', 'd' ]
console.log(list);

//Mutable
const fruits = ["apple", "orange", "grapes", "mango", "banana"];
let res = fruits.slice(0, 1);
let res1 = fruits.slice(1, 4);
console.log(res); // [ 'apple' ]
console.log(res1); // [ 'orange', 'grapes', 'mago' ]
console.log(fruits);

let res3 = fruits.slice(2);
console.log(res3); // [ 'grapes', 'mango', 'banana' ]
let res4 = fruits.slice(1, 3);
console.log(res4); // [ 'orange', 'grapes' ]

//add elements at a certain index
const fruitsList = ["mango", "apple", "orange", "grapes"];
// console.log("return value", fruitsList.splice(1, 1, "kiwi")); // ["apple"]
console.log(fruitsList); // [ 'mango', 'kiwi', 'orange', 'grapes' ]

console.log("return value", fruitsList.splice(1, 2, "kiwi"));
console.log(fruitsList);

const players = ["sachin", "virat", "kohli", "yuvarj", "sehwga"];
// console.log(players.splice(2, 2)); // [ 'kohli', 'yuvarj' ]
// console.log(players); // [ 'sachin', 'virat', 'sehwga' ]

console.log(players.splice(1, 2)); //[ 'virat', 'kohli' ]
console.log(players); // [ 'sachin', 'yuvarj', 'sehwga' ]
