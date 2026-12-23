//stringIncludes("awesome","e") //true
//stringIncludes("awesome","z") //false

function stringIncludes(str, char) {
  for (let i = 0; i < str.length; i++) {
    if (str[i] == char) return true;
  }
  return false;
}
console.log(stringIncludes("awesome", "e")); //true
console.log(stringIncludes("awesome", "z")); //false
