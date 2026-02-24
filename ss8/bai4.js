const players = [
  "Messi - Forward - 30",
  "Ronaldo - Forward - 28",
  "Neymar - Forward - 18",
  "De Bruyne - Midfielder - 12",
  "Kante - Midfielder - 5",
  "Van Dijk - Defender - 6",
  "Alisson - Goalkeeper - 1"
];

function getReversedNames(players) {
  return players
    .map(function(player) {
      return player.split(" - ")[0];
    })
    .reverse(); 
};
getReversedNames(players);