const values = [
  true,
  1,
  -1,
  [10, 20],
  [],
  {},
  { name: "mamata" },
  "dct",
  {},
  false,
  0,
  undefined,
  null,
  NaN,
  "",
];

function truthyFalsyVal(values) {
  let trueResult = [];
  let falseResult = [];
  /*---forloop----*/
  for (let i = 0; i < values.length; i++) {
    // values[i] ? trueResult.push(values[i]) : falseResult.push(values[i]);
  }

  /*-----for...of-----loop*/
  for (let ele of values) {
    // ele ? trueResult.push(ele) : falseResult.push(ele);
  }
  /*---forEach----*/
  values.forEach((ele) => {
    ele ? trueResult.push(ele) : falseResult.push(ele);
  });

  return { trueResult, falseResult }; // trueResult: [ true, 1, -1, [ 10, 20 ], [], {}, { name: 'mamata' }, 'dct', {} ]
}
console.log(truthyFalsyVal(values)); // falseResult:[ false, 0, undefined, null, NaN, '' ]
