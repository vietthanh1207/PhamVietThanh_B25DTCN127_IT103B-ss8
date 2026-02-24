// Mảng danh sách cầu thủ
const players = [
  "Messi - Forward - 30 - 10",
  "Ronaldo - Forward - 28 - 5",
  "Neymar - Forward - 18 - 12",
  "De Bruyne - Midfielder - 12 - 18",
  "Kante - Midfielder - 5 - 6",
  "Van Dijk - Defender - 6 - 2",
  "Alisson - Goalkeeper - 1 - 0"
];

function reportTopPerformers(minPerformance, players) {
  const topPlayers = players
    .map(function(player) {
      const parts = player.split(" - ");
      const name = parts[0];
      const goals = Number(parts[2]);
      const assists = Number(parts[3]);
      const performance = goals + assists;

      return {
        name: name,
        performance: performance
      };
    })
    .filter(function(player) {
      return player.performance >= minPerformance;
    });

  topPlayers.forEach(function(player) {
    console.log(player.name + ": " + player.performance);
  });

  const totalPerformance = topPlayers.reduce(function(total, player) {
    return total + player.performance;
  }, 0);

  console.log("Tổng hiệu suất: " + totalPerformance);

  return totalPerformance;
};
reportTopPerformers(30, players);