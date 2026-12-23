var name;
console.log(name); // undefined
console.log(typeof name); // undefined

var city = "Bangalore";
console.log(typeof city); // string

var temp = 23.8;
console.log(typeof temp); // "number"
console.log(typeof typeof temp); // string

var tags = ["React", "Javascript", "C++", "tags"];
console.log(tags); // [ 'React', 'Javascript', 'C++', 'tags' ]
console.log(typeof tags); // object
console.log(Array.isArray(tags)); //true

var obj = {
  name: "Mamata",
  age: 30,
};
console.log(typeof obj); // object
console.log(Array.isArray(obj)); // false

var isAdmin = true;
console.log(isAdmin); // true
console.log(typeof isAdmin); // boolean

var greet = function () {
  console.log("Hiii");
};
greet(); // Hiiii
