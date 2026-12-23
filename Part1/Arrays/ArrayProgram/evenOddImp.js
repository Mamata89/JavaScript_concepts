//First way  => if
let arr = [11, 35, 49, 34, 57];
function evenOdd(num) {
  if (num % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  }
}
console.log(evenOdd(10)); //Even
console.log(evenOdd(11)); // Odd

//Second Way => for loop
function evenOddArr(arr) {
  let even = [];
  let odd = [];
  if (!arr.length) return [];
  for (let i = 0; i < arr.length; i++) {
    arr[i] % 2 === 0 ? even.push(arr[i]) : odd.push(arr[i]);
  }
  return { even, odd };
}
console.log(evenOddArr([11, 20, 35, 43])); // { even: [ 20 ], odd: [ 11, 35, 43 ] }
console.log(evenOddArr([])); // []

//Third Way  => Using filter() method
function evenOddNum(arr) {
  let even = [];
  let odd = [];

  arr.filter((ele) => (ele % 2 === 0 ? even.push(ele) : odd.push(ele)));
  return { even, odd };
}
console.log(evenOddNum(arr)); // { even: [ 34 ], odd: [ 11, 35, 49, 57 ] }
console.log(evenOddNum([])); // {even:[], odd:[]}

// Fourth way  => for..of / for...in
function evenOddLoop(arr) {
  let even = [];
  let odd = [];

  /*---forof---*/
  //   for (let ele of arr) {
  //     ele % 2 === 0 ? even.push(ele) : odd.push(ele);
  //   }

  /*---- forEach----*/
  arr.forEach((ele) => {
    ele % 2 === 0 ? even.push(ele) : odd.push(ele);
  });
  return { even, odd };
}
console.log("for...of/forEach", evenOddLoop(arr)); //{ even: [ 34 ], odd: [ 11, 35, 49, 57 ] }
console.log("for..of/froEach", evenOddLoop([])); // { even: [], odd: [] }
