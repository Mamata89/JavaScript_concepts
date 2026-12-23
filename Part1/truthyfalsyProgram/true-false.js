const menuItems = [
  { id: 1, name: "Panner Chilly", isVeg: true },
  { id: 2, name: "Chilly Chicken", isVeg: false },
  { id: 3, name: "Veg Biryani", isVeg: true },
  { id: 4, name: "mutton Biryani", isVeg: false },
];

const trueResult = menuItems.filter((ele) => {
  return ele.isVeg;
});

console.log(trueResult);
/*----Output ----*/
// [
//   { id: 1, name: "Panner Chilly", isVeg: true },
//   { id: 3, name: "Veg Biryani", isVeg: true },
// ];

const falseResult = menuItems.filter((ele) => {
  return !ele.isVeg;
});
console.log(falseResult);
/*---Output ----*/
// [
//   { id: 2, name: "Chilly Chicken", isVeg: false },
//   { id: 4, name: "mutton Biryani", isVeg: false },
// ];

//Using includes()
function searchItems(menuItems, itemName) {
  const result = menuItems.filter((item) => {
    return item.name.includes(itemName);
  });
  return result;
}
console.log(searchItems(menuItems, "Chilly Chicken")); // [ { id: 2, name: 'Chilly Chicken', isVeg: false } ]
