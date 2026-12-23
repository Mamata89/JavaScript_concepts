//push
const players = ["Sachin", "Virat", "Dravid", "sehwag"];
console.log(players); //[ 'Sachin', 'Virat', 'Dravid', 'sehwag' ]
players.push("Dhoni"); // [ 'Sachin', 'Virat', 'Dravid', 'sehwag', 'Dhoni' ]
console.log(players);

players.unshift("sehwag");
console.log(players); // [ 'sehwag', 'Sachin', 'Virat', 'Dravid', 'sehwag', 'Dhoni' ]

players.pop();
console.log(players); // [ 'sehwag', 'Sachin', 'Virat', 'Dravid', 'sehwag' ]

players.shift();
console.log(players); // [ 'Sachin', 'Virat', 'Dravid', 'sehwag' ]

players.push("jadeja", "kumble");
console.log(players); // [ 'Sachin', 'Virat', 'Dravid', 'sehwag', 'jadeja', 'kumble' ]

console.log(players.join("_")); // Sachin_Virat_Dravid_sehwag_jadeja_kumble

//reverse()  => Mutable
const list = ["apple", "mango", "bananna", "grapes", "orange"];
console.log(list); // [ 'apple', 'mango', 'bananna', 'grapes', 'orange' ]
list.reverse();
console.log(list); // [ 'orange', 'grapes', 'bananna', 'mango', 'apple' ]

//Removing Duplicate elemnts frm an array of Objecy
const books = [
  { title: "C++", author: "Bjare" },
  { title: "JAva", author: "JAmes" },
  { title: "Python", author: "Guide" },
  { title: "JAva", author: "JAmes" },
];

const res = books.filter((book, index) => {
  return index === books.findIndex((o) => o.title === book.title);
});
console.log(res);
/*[
  { title: 'C++', author: 'Bjare' },
  { title: 'JAva', author: 'JAmes' },
  { title: 'Python', author: 'Guide' }
]*/
