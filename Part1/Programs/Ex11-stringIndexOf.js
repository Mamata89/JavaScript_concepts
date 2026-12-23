//stringIndexOf("awesome", 'a') // 1
//stringIndexOf("awesome", 'z') // -1
/*----Old way----*/
function stringIndexOf(str, char) {
  let result = -1;

  for (let i = 0; i < str.length; i++) {
    if (str[i] === char) {
      result = i;
      break;
    }
  }
  return result;
}
console.log(stringIndexOf("awesome", "e")); // 2
console.log(stringIndexOf("awesome", " z")); // -1

/*----Optimized way----*/

const stringIndexOfUpdate = (str, char) => {
  for (let i = 0; i < str.length; i++) {
    if (str[i] === char) return i;
  }
  return -1;
};

console.log(stringIndexOfUpdate("awesome", "e")); // 2
console.log(stringIndexOfUpdate("awesome", "z")); // -1
