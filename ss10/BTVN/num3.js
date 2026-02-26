const players = [
  { name: "Messi", position: "Forward", age: 36, goals: 25, assists: 15, matches: 34 },
  { name: "Ronaldo", position: "Forward", age: 39, goals: 30, assists: 10, matches: 38 },
  { name: "Neymar", position: "Forward", age: 32, goals: 18, assists: 20, matches: 32 },
  { name: "De Bruyne", position: "Midfielder", age: 33, goals: 8, assists: 25, matches: 35 },
  { name: "Kante", position: "Midfielder", age: 33, goals: 2, assists: 5, matches: 36 },
  { name: "Van Dijk", position: "Defender", age: 33, goals: 5, assists: 3, matches: 33 },
  { name: "Alisson", position: "Goalkeeper", age: 31, goals: 0, assists: 1, matches: 37 }
];

//Viết hàm getFilteredTotalGoals(minGoals, teamPlayers) nhận vào:
//minGoals: số bàn thắng tối thiểu
//teamPlayers: mảng players

 const getFilteredTotalGoals = (minGoals, teamPlayers) => {
    //Lọc ra các cầu thủ có goals >= minGoals
 const totalGoals = teamPlayers.filter(element => element.goals > minGoals)
               .reduce((acc, element) => {
                return acc + element.goals;
 },0);

 console.log(`Tổng số bàn thăng của các cầu thủ đạt chỉ tiêu là: ${totalGoals}`);
};

let minGoals = +prompt("Nhập số bàn thắng tối thiều");
getFilteredTotalGoals(minGoals, players);
 
                