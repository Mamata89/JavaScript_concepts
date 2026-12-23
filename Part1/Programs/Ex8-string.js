//slice()
const name = "mahesh";
const res = name[0].toUpperCase() + name.slice(1).toLowerCase();
console.log(res); // Mahesh
const res1 = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
console.log(res1); // Mahesh

const num = "01234567890";
console.log(num.slice(0, 4)); // 0123
console.log(num.slice(0, 3)); // 012

function format() {
  const source = "01234567890";
  return `${source.slice(4, 7)}-${source.slice(7)}`;
}
console.log(format()); // 456-7890

const arr = [1, 2, 4];
console.log(Array.isArray(arr));

/*-------padStart & padEnd------*/
console.log("42".padStart(5)); // "   42"
console.log("7".padStart(3, "0")); // "007"
console.log("5581".padStart(16, "*")); // "************5581"

console.log("4".padEnd(5)); // "4   "
console.log("coffee".padEnd(15, ".")); // ("coffee.........");
console.log("abc".padEnd(10, "foo")); // "abcfoofoof"
console.log("HEllo".padEnd(3, "*")); // HEllo (changed)

const items = [
  { name: "Apple", price: "1,50" },
  { name: "WaterMelon", price: "12.00" },
];
items.forEach((item) => {
  const label = item.name.padStart(15, "*");
  const amt = item.price.padEnd(7, "*");
  console.log(label + amt);
});

/*----string concatenation----*/
const nameStr = "world";
console.log("hello" + nameStr); //helloworld;
console.log(`hello${nameStr}`); //helloworld
console.log(`hello ${nameStr}`); // hello world

const strName = "dct";
let str = " "; // empty string
console.log(str); //" "
str = name[0];
console.log(str); //"m"
let strSpace = " ";
strSpace = strSpace + strName[0];
console.log(strSpace); // " d" (space is added)

//loop
const city = "abc";
for (let i = 0; i < city.length; i++) {
  console.log(city[i]); // a b c
  console.log(city.charAt(i)); // a b c
}

const v1 = null;
console.log(5 + v1); // 5

const v2 = undefined;
console.log(5 + undefined); // NaN
