function Example(str) {
  let word = str.split("_");

  let res = word
    .map((ele) => {
      return ele.charAt(0).toUpperCase() + ele.slice(1);
    })
    .join("");
  return res;
}
console.log(Example("hello_World")); // "helloWorld"
console.log(Example("first_Name")); // firstName
console.log(Example("make_in_India")); //makeInIndia

// .join(" ")   => hello World, first Name,  make In India
// .join("")   => helloWorld,firstName,makeInIndia
// .join(",")   => hello,World,   first,Name,    make,In,India
