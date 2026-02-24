

function reportByPosition(players, minGoals = 0) {
  const filtered = players
    .map(p => {
      const [name, position, goals, assists, matches] = p.split(" - ");
      return {
        name,
        position,
        goals: Number(goals),
        assists: Number(assists),
        matches: Number(matches)
      };
    })
    .filter(p => p.goals >= minGoals);

  const grouped = filtered.reduce((acc, player) => {
    if (!acc[player.position]) {
      acc[player.position] = [];
    }
    acc[player.position].push(player);
    return acc;
  }, {});

  console.log("BÁO CÁO HIỆU SUẤT THEO VỊ TRÍ\n");

  let totalGoals = 0;

  Object.entries(grouped).forEach(([position, players]) => {
    const count = players.length;
    const goals = players.reduce((sum, p) => sum + p.goals, 0);
    const assists = players.reduce((sum, p) => sum + p.assists, 0);
    const matches = players.reduce((sum, p) => sum + p.matches, 0);
    const avgPerformance = ((goals + assists) / matches).toFixed(2);

    totalGoals += goals;

    console.log(`${position}:`);
    console.log(`- Số cầu thủ: ${count}`);
    console.log(`- Tổng bàn thắng: ${goals}`);
    console.log(`- Tổng kiến tạo: ${assists}`);
    console.log(`- Tổng số trận: ${matches}`);
    console.log(`- Trung bình hiệu suất/trận: ${avgPerformance}\n`);
  });

  console.log("------------------------");
  console.log(`Tổng bàn thắng toàn đội : ${totalGoals}`);
}

const players = [
  "Messi - Forward - 40 - 20 - 50",
  "Ronaldo - Forward - 33 - 25 - 54",
  "Neymar - Forward - 0 - 0 - 0",
  "Modric - Midfielder - 8 - 25 - 35",
  "Ramos - Defender - 5 - 3 - 33",
  "Neuer - Goalkeeper - 0 - 0 - 40"
];

reportByPosition(players, 5);