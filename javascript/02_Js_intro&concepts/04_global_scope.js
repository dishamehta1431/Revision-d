let game = "gta-5";

const activity = "running";

var message = "good evening";

function chechGlobalScope() {
  console.log(game);
  console.log(activity);
  console.log(message);
}

if (true) {
  console.log(game);
  console.log(activity);
  console.log(message);
}

chechGlobalScope();

// hierchiery

// const->let->var
