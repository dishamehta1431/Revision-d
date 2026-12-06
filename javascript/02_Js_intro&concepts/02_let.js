function game() {
  if (true) {
    let game = "GTA-6";

    console.log("i am playing", game);
  }

  console.log("what is the name game currently  you are playing", game);
}

game();

// declaration

let activity;

// intialization

activity = "walking";

console.log("activity", activity);

// redeclaration can't possible in same scope

// let activity;

if (true) {
  let activity = "running";

  console.log("i am currently doing", activity);
}
