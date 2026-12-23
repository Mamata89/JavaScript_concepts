function swapFunc(str) {
  // let word = [...str];
  // console.log(word);
  const res = [...str] //
    .map((char) =>
      char === char.toLowerCase() ? char.toUpperCase() : char.toLowerCase(),
    )
    .join("");
  return res;
}
console.log(swapFunc("dcTaacdemy The game")); // DCtAACDEMY tHE GAME
