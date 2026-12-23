//Check whether the char is present in a string or not

function indexOfEx(str, char) {
  let res = str.indexOf(char);
  return res;
}
console.log(indexOfEx("awesome", "e")); // 2
console.log(indexOfEx("awesome", "z")); // -1

function includeStr(str, char) {
  let res = str.includes(char);
  return res;
}
console.log(includeStr("awesome", "e")); // true
console.log(includeStr("awesome", "z")); // false

//For array using indexOf

function includesArray(arr, fruit) {
  let res = arr.includes(fruit);
  return res;
}
console.log(includesArray(["mango", "apple", "orange"], "orange")); //true
console.log(includesArray(["mango", "apple", "orange"], "banana")); // false
