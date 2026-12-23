const city = "mamata";
console.log(city.indexOf("a")); // 1
console.log(city.lastIndexOf("a")); // 5

console.log(city.indexOf("z")); // -1
console.log(city.lastIndexOf("z")); // -1

console.log(city.includes("a")); //true
console.log(city.includes("z")); // false

console.log(city.indexOf("a") == 1); // true
console.log(city.indexOf("z") == 0); // false

const phrase = "javascript is awesome";
console.log(phrase.indexOf("awesome")); // 14
console.log(phrase.indexOf(null)); // -1

const language = "js,rb,py";
console.log(language.split(",")); // [ 'js', 'rb', 'py' ]
console.log(language.split("")); //['j','s',',','r','b',',','p','y']

const name = "mamata";
console.log(name.split("")); // [ 'm', 'a', 'm', 'a', 't', 'a' ]

const str = "mamata moger";
console.log(str.split(" ")); // ["mamata", "moger"];
console.log(str.split("")); // ['m','a','m','a','t','a','m','o','g','e','r']
// const str = "mamata,moger";
// console.log(str.split(",")); //[ 'mamata', 'moger' ]

const arr = [NaN];
console.log(arr.indexOf(NaN)); // -1
console.log(arr.includes(NaN)); // true
