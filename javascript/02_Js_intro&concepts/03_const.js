function greeting() {
  const message = "good evening";

  console.log(message);
}

greeting();

const game = "GTA-5";

console.log("game is", game);

//  can't redeclaration and initialization

// game = "vice city";

// console.log("game is", game);

// const game = "hill climb";

// console.log("game is", game);

const employee = {
  id: 1,
  name: "alice",
  city: "bhavnagar",
};

console.log("emp name", employee.name);

employee.name = "dexter";

console.log("updated employee name", employee.name);
console.log("emp city", employee.city);
