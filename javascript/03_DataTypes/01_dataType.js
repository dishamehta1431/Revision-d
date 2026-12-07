//

// primitive

// String
// Number
// Boolean
// BigInt
// undefined
// null
// Symbol

// => passed by value

// non primitive

// object

// => passed by reference

// deep copy=>passed by value

let a = 10;

let b = a;

console.log("a before", a);

console.log("b before", b);

b = 14;

console.log("a after", a);
console.log("b after", b);

// shallow copy => sopy by reference

let color1 = {
  name: "purple",
};

let color2 = color1;

console.log("color 1 before", color1);

console.log("color 2 before", color2);

color2.name = "blue";

console.log("color 1 after", color1);

console.log("color 2 after", color2);
