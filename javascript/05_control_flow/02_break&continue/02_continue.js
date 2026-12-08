let num = [12, 14, 31, 24, 26, 56, 78, 98, 34, 56];

for (let i = 0; i < num.length; i++) {
  if (num[i] % 2 !== 0) {
    console.log("odd number", num[i]);
    continue;
  }
}
