let box1 = "sugar";
let box2 = box1;
box1 = "brown sugar";
console.log(box1); // brown sugar
console.log(box2); // sugar

const box3 = {
  contents: "salt",
};
const box4 = box3;
box3.contents = "pepper";
console.log("box3", box3); // box3 { contents: 'pepper' }
console.log("box4", box4); // box4 { contents: 'pepper' }

const box5 = { ...box3 };
console.log("box5", box5); // box5 { contents: 'pepper' }

const box6 = Object.assign({}, box3);
console.log("box6", box6); // box6 { contents: 'pepper' }
