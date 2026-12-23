//Formatter Program

const str = "1234567890";
console.log(str.slice(0, 3)); // 123
console.log(str.slice(3, 6)); // 456
console.log(str.slice(6)); // 7890

function formatter(str) {
  const first = str.slice(0, 3);
  const sec = str.slice(3, 6);
  const third = str.slice(6);
  return `(${first}) ${sec}-${third}`;
}
console.log(formatter("1234567890")); // (123) 456-7890
console.log(formatter("1234512345")); // (123) 451-2345
