const playerNames = [
  "Messi",
  "Ronaldo",
  "Neymar",
  "De Bruyne",
  "Kante",
  "Van Dijk",
  "Alisson"
];
function upName (playerNames){
    return playerNames.map(function (name){
        return name.toUpperCase();
    });
};
console.log(upName (playerNames));
