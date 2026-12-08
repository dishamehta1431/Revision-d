let employee = [
  "dexter",
  "alice",
  "bob",
  "denver",
  "tokyo",
  "berlin",
  "charlie",
];

for (let i = 0; i < employee.length; i++) {
  console.log("current emp name", employee[i]);

  if (employee[i] === "denver") {
    console.log("found", employee[i]);
    break;
  }
}
