console.log(typeof NaN); // number
console.log(typeof typeof Number); // string
console.log(typeof null);
console.log(typeof undefined);

console.log(typeof "JS"); //string
console.log(typeof 42); // number
console.log(typeof 10n); // bigint
console.log(typeof true); // boolean
console.log(typeof Symbol()); //symbol
console.log(typeof { a: 1 }); // object
console.log(typeof [1, 2, 3, 4]); // object
console.log(typeof function () {}); // function

console.log(undefined + null); // NaN
console.log(undefined + NaN); // NaN
console.log(undefined + undefined); // NaN
console.log(NaN + null); // NaN
console.log(null + null); // 0
console.log(NaN + NaN); // NaN

console.log(null + 0);
console.log(null > 0);
console.log(null < 0);
console.log(null < 1);
console.log(null > 1);

console.log(NaN + 0);
console.log(undefined + 0);
console.log(undefined > 0);
console.log(NaN > null);
console.log(NaN > 0);

console.log([] == []); // false
