const players = [
  "Messi - Forward",
  "Ronaldo - Forward",
  "Neymar - Forward",
  "De Bruyne - Midfielder",
  "Kante - Midfielder",
  "Van Dijk - Defender",
  "Alisson - Goalkeeper"
];

function filterPlayersByPosition(position, players) {
  return players.filter(function(player) {
    return player.split(" - ")[1] === position;
  });
}

let result = [];
let continueInput = true;

while (continueInput) {
  let position = prompt(
    "Nhập vị trí cần hiển thị (Forward, Midfielder, Defender, Goalkeeper):"
  );

  let filteredPlayers = filterPlayersByPosition(position, players);

  result = result.concat(filteredPlayers);

  let answer = prompt("Bạn có muốn hiển thị thêm vị trí khác không? (có/không)");

  if (answer.toLowerCase() !== "có") {
    continueInput = false;
  }
}

console.log("Danh sách cầu thủ theo yêu cầu:");
result.forEach(function(player) {
  console.log(player);
});