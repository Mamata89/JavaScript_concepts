//Remove Duplicats from an arrary   => 4 Ways   => indexOf(), filter(), reverse(), forEach(), SET()

let chars = ["A", "B", "A", "C", "B", "C", "E"];

// Example => using  indexOf()
chars.forEach((ele, index) => {
  console.log(`${index} - ${ele} = ${chars.indexOf(ele)}`);
});

//Example => using filter()
function uniqueChars() {
  const res = chars.filter((ele, index) => {
    return index === chars.indexOf(ele); // index and indexOf value must be same
  });
  return res;
}
console.log("Unique Chars", uniqueChars()); // Unique Chars [ 'A', 'B', 'C','E' ]

//Example  to display repeated chars =>  revers of Previous example => !==
const duplicaterRes = () => {
  const res = chars.filter((ele, index) => {
    return chars.indexOf(ele) !== index;
  });
  return res;
};
console.log("Only Duplicate Value", duplicaterRes()); //[ 'A', 'B', 'C' ]

//Example => using includes() and forEach()
let uniqueCharsArr = [];
chars.forEach((ele, index) => {
  if (!uniqueCharsArr.includes(ele)) {
    uniqueCharsArr.push(ele);
  }
});
console.log("unique array", uniqueCharsArr); // [ 'A', 'B', 'C', 'E' ]

//Using Set
const result = [...new Set(chars)];
console.log("using SET()", result); // using SET() [ 'A', 'B', 'C', 'E' ]
