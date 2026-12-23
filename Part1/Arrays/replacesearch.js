/*----replace()---*/
const str = "hello world";
console.log(str.replace("hello", "hiiii")); //hiiii world

const txt = "Hello World";
const str1 = "Mamata";
console.log(txt.replace("World", str1)); // Hello Mamata

/*---search() ----*/
const text = "Hello World";
console.log(txt.search("World")); // 6

/*-----reduce()----*/
const arr = [1, 2, 3, 4, 5];
const result = arr.reduce((acc, curVal) => {
  return acc + curVal;
}, 0);
console.log(result); // 15

const array = [10, 4, 5, 3, 8];
const reducer = (acc, curVal) => {
  return acc + curVal;
};
console.log(array.reduce(reducer)); // 30
console.log(array.reduce(reducer, 5)); // 35
