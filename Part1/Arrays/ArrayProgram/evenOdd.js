const numbers = [10, 20, 27, 33, 65, 30, 40, 50];
const res = numbers.find((ele) => ele % 2 === 0);
console.log(res); // 10

const result = numbers.filter((ele) => ele % 2 === 0);
console.log(result); // [ 10, 20, 30, 40, 50 ]

console.log(numbers.indexOf(30)); // 5
console.log(numbers.indexOf(30) >= 0); // true
console.log(numbers.includes(30)); // true

function findFile(num) {
  return num.find((ele) => ele > 25);
}
console.log(findFile(numbers)); // 27
console.log(findFile([1, 2, 3, 4, 5])); // undefined

/*----Push into an array------*/
const arr = [10, 9, 30, 39, 16, 17, 49];
function Example(arr) {
  let evenArr = [];
  let oddArr = [];
  if (arr.length > 0) {
    arr.filter((ele) => {
      ele % 2 === 0 ? evenArr.push(ele) : oddArr.push(ele);
    });
  } else {
    console.log("empty");
  }
  console.log("Even Array:", evenArr, "Odd Array:", oddArr);
  //   return { "Even Array": evenArr, "Odd Array": oddArr };
}
// console.log(Example(arr));
Example(arr);
