//If expexcted result is String => we perform operation on a string
//If expected result is array => we perform operation on a array

// fakeBinary("12367812"); //  00011100   => Expected Output is a  STRING
// fakeBinary("12367812"); //[0,0,0,1,1,1,0, 0]  => Expected Output is a ARRAY

function fakeBinaryString(str) {
  let result = "";

  for (let i = 0; i < str.length; i++) {
    if (str[i] < 5) {
      // console.log(str[i], result + 0);
      result = result + 0;

      // console.log(result);
    } else {
      result = result + 1;
    }
  }

  return result; // 00011100   (string format)
}
console.log("String format", fakeBinaryString("12367812"));

function fakeBinaryArray(str) {
  const res = str.split("").map((val) => {
    return val < 5 ? "0" : "1";
  });
  return res;
}

console.log("Array format", fakeBinaryArray("12367812")); //[0,0,0,1,1,1,0,0]
