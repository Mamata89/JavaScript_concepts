const arr = [11, 20, 55, 32];
function evenOdd(arr) {
  if (!arr.length) return [];
  let even = [];
  let odd = [];

  for (const ele of arr) {
    ele % 2 === 0 ? even.push(ele) : odd.push(ele);
  }

  // arr.forEach((ele) => {
  //      ele % 2 === 0 ? even.push(ele) : odd.push(ele)
  // })
  return { even, odd };
}
console.log(evenOdd(arr)); // { even: [ 20, 32 ], odd: [ 11, 55 ] }
console.log(evenOdd([]));
