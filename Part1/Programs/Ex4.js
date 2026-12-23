let tempVal = "25.7";
console.log(typeof tempVal); // string
tempVal = tempVal + 1;
console.log(tempVal); //25.71

//Convert form String to number
let tempValue = parseFloat(tempVal);
console.log(tempValue); // 25.71
console.log(typeof tempValue); // number

tempValue = tempValue + 2;
console.log(tempValue); //27.71

let age = "2";
console.log(typeof age); // string
age = parseInt(age);
console.log(typeof age); // number

const speed = "60";
const distance = "238.6";
console.log(parseFloat(speed));
console.log(Number(speed));

//To convert from number to string  => using ' '+ num & String(num)
const num = 124;
const res = " " + num;
console.log(typeof res, res); // string 124

const res2 = String(num);
console.log(res2, typeof res2); // string 124

// + Operator
const str1 = "Hello";
const str2 = "World";
console.log(str1 + str2); //HelloWrold
