//Sachin tendulkar  => ST

function Example(str) {
  let word = str.split(" ");
  console.log(word);
  let res = word
    .map((ele) => {
      return ele[0].toUpperCase();
    })
    .join("");
  return res;
}
console.log(Example("Sachin tendulkar")); // ST

// HI MAMATA  => hi maMATA
function ExampleStr(str) {
  let word = str.split(" ");
  const res = word
    .map((ele) => {
      return ele.slice(0, 2).toLowerCase() + ele.slice(2).toUpperCase();
    })
    .join(" ");
  return res;
}
console.log(ExampleStr("HI MAMATA"));

//"Make in India"   => #MakeInIndia
function ExampleStr1(str) {
  let word = str.split(" ");
  let res = "#";
  const result = word
    .map((ele) => {
      return ele[0].toUpperCase() + ele.slice(1).toLowerCase();
    })
    .join("");
  res = res + result;
  return res;
}
console.log(ExampleStr1("Make in India")); // #MakeInIndia

//"Robin Singh form USA"  => robin_singh_from_usa
function ExampleStr2(str) {
  //   let word = str.toLowerCase().split(" ");
  //   word = word.join("_");
  //   console.log(word);
  let word = str.split(" ");
  const res = word
    .map((ele) => {
      return ele.toLowerCase();
    })
    .join("_");
  return res;
}

console.log(ExampleStr2("Robin Singh from USA")); // robin_singh_from_usa

function numEx() {
  console.log("10" + "1" - 1 === 100); //true
}
numEx();
