let user = {
  name: "tapas",
  age: 40,
  "is adimin": true,
};

console.log(user.name); // tapas
console.log(user["name"]); // tapas

// console.log(user.is admin) // error
console.log(user["is admin"]);

user.isSeniorCitizen = false;
user["movie time"] = true;

console.log(user);
/*{
  name: 'tapas',
  age: 40,
  'is adimin': true,
  isSeniorCitizen: false,
  'movie time': true
} */

delete user["movie time"];
console.log(user);

const somekey = "age";
console.log(user.somekey); // undefined
console.log(user[somekey]);

//Contructor function
function Car(name, model) {
  ((this.name = name), (this.model = model));
}
const bmwCar = new Car("BMW", "X1");
const audiCar = new Car("Audi", "A8");
console.log(bmwCar); // Car { name: 'BMW', model: 'X1' }
console.log(audiCar); // Car { name: 'Audi', model: 'A8' }

console.log(bmwCar instanceof Car); // true

const person = new Object();
person.name = "abc";
person.email = "abc@test.com";
person.age = 30;
console.log(person); // { name: 'abc', email: 'abc@test.com', age: 30 }

// factory function
function createUser(name, age) {
  return {
    name,
    age,
    greet() {
      console.log(this.name);
    },
  };
}

const user1 = createUser("tapas", 39);
console.log(user1); // { name: 'tapas', age: 39, greet: [Function: greet] }
// user1.name;
// user1.age;
user1.greet(); //tapas

//for..in loop
const profile = {
  name: "Tapas",
  company: "abc",
  message: function () {
    console.log(`Name is:${this.name}`);
  },
  address: {
    city: "Bangalore",
    county: "India",
    greeting: function () {
      console.log("greeting function");
    },
  },
};

for (let key in profile) {
  console.log("key", key);
  console.log("values", profile[key]);
}
for (let key in profile) {
  // console.log("key", key);
  // console.log("values", profile[key]);
}
// console.log(Object.keys(profile))
// console.log(Object.values(profile));

console.log(profile.salary); //udefined
console.log("salary" in profile); // false
console.log("name" in profile); // true

if (!profile.salary) {
  console.log("Salary not in profile");
}

console.log(profile.address.country);
console.log(profile.address.greeting());
console.log(profile.message());
