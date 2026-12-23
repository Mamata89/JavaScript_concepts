//To check whether Character is present ornot
function charPresent(str, char) {
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === char) {
      count++;
    }
  }
  return count;
}
console.log(charPresent("awesome", "e")); //2

function charPresentSpilt(str, char) {
  let word = str.split("");
  let count = 0;
  const res = word.map((ele) => {
    if (ele.includes(char)) count++;
  });
  return count;
}
console.log(charPresentSpilt("aaweasomae", "e")); //2
console.log(charPresentSpilt("aaweasomae", "a")); //4
