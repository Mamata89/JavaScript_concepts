//Object Refernce
let fruit = { name: "mango" }; // XA01
const oneMoreFruit = { name: "mango" }; // YB02

console.log(fruit === oneMoreFruit); // false
console.log("before", fruit, oneMoreFruit);
fruit = oneMoreFruit;
console.log("after", fruit, oneMoreFruit);
console.log(fruit === oneMoreFruit); //true
console.log(fruit === oneMoreFruit); // true

//Static Methods
const target = { p: 1, a: 2 };
const source = { a: 3, b: 5 };
const returnedObj = Object.assign(target, source);
console.log(returnedObj); // { p: 1, a: 3, b: 5 }

const obj1 = {
  name: "MAmata",
};
const obj2 = Object.assign({}, obj1);
console.log(obj1, obj2);
console.log(obj1 === obj2); // false

const obj3 = {
  a: 1,
  b: { c: 2 },
};
const obj4 = Object.assign({}, obj3);
console.log("before obj3", obj3); //before  obj3 { a: 1, b: { c: 2 } }
console.log("before obj4", obj4); //before  obj4 { a: 1, b: { c: 2 } }
obj4.b.c = 3;
obj4.a = 100;
console.log("after obj3", obj3); //after  obj3 { a: 1, b: { c: 3 } }
console.log("after obj4", obj4); //after  obj4 { a: 100, b: { c: 3 } }

const obj5 = structuredClone(obj3);
obj5.b.c = 160;
obj5.a = 345;
console.log("after obj3", obj3); //after  obj3 { a: 1, b: { c: 3 } }
console.log("after obj5", obj5); //after obj5 { a: 345, b: { c: 160 } }

// Object.entries()
const user = {
  name: "Tapss",
};
