function reverseStr(str) {
  let word = str.split("");
  let result = "";
  const res = word.map((ele) => {
    result = ele + result;
  });
  return result;
}
console.log(reverseStr("komala")); // alamok
