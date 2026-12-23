//Example for Global Scope
var fruit = "Mango";
console.log(fruit); // Mango

function getFruits() {
  console.log(fruit); // Mango
}
getFruits();

//ES5 =>  VAR is FUNCTION SCOPED

function userInfoES5(loggedIn) {
  console.log("Before if", user); // undefined
  if (loggedIn) {
    var user = {
      name: "Mamat",
      email: "mamata@test.com",
    };
  }
  console.log("After if", user); // After if { name: 'Mamat', email: 'mamata@test.com' }   =>  can access var outside block
}
console.log(userInfoES5(true));

//ES6 => LET or CONST => BLOCK SCOPED
function userInforES6(isLoggedIn) {
  if (isLoggedIn) {
    let user = {
      name: "Mamata",
      email: "mamata@test.com",
    };
    console.log(user);
    return user; //  cannot acces outsie so we write return inside blcok scopes
  }
  //   return user;   // Error => Cannot acces outside if block
}
console.log(userInforES6(true));
