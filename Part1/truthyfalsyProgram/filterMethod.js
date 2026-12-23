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

function filterTruthFalsy(values) {
  const truthyResult = values.filter((ele) => ele);
  const falsyResult = values.filter((ele) => !ele);
  console.log("truethy", truthyResult); // truthy [ true, 1, -1, [ 10, 20 ], [], {}, { name: 'mamata' }, 'dct', {} ]
  console.log("falsy value", falsyResult); //falsy value [ false, 0, undefined, null, NaN, '' ]
}
// filterTruthFalsy(values);

// With filter without arrow

function filterTruthFalsyFunc(values) {
  const truthyResult = values.filter(function (ele) {
    return ele;
  });
  const falsyResult = values.filter(function (ele) {
    return !ele;
  });
  console.log("truthy Value", truthyResult); // truthy Value [ true, 1, -1, [ 10, 20 ], [], {}, { name: 'mamata' }, 'dct', {} ]
  console.log("falsy values", falsyResult); // falsy values [ false, 0, undefined, null, NaN, '' ]
}
filterTruthFalsyFunc(values);

//alternate ,ethods
console.log(values.filter(Boolean)); // [ true, 1, -1, [ 10, 20 ], [], {}, { name: 'mamata' }, 'dct', {} ]
console.log(
  values.filter(function (ele) {
    return ele;
  }),
); // [ true, 1, -1, [ 10, 20 ], [], {}, { name: 'mamata' }, 'dct', {} ]
