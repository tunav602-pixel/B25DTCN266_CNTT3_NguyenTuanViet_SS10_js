// object cho sẵn
const teamHistory = [
  {
    name: "Messi",
    position: "Forward",
    nationality: "Argentina",
    seasons: {
      "2022-2023": { matches: 34, goals: 21, assists: 14, yellowCards: 3 },
      "2023-2024": { matches: 32, goals: 25, assists: 15, yellowCards: 2 },
      "2024-2025": { matches: 28, goals: 18, assists: 12, yellowCards: 1 },
    },
  },
  {
    name: "Ronaldo",
    position: "Forward",
    nationality: "Portugal",
    seasons: {
      "2022-2023": { matches: 38, goals: 28, assists: 8, yellowCards: 5 },
      "2023-2024": { matches: 35, goals: 30, assists: 10, yellowCards: 4 },
      "2024-2025": { matches: 30, goals: 22, assists: 9, yellowCards: 3 },
    },
  },
];

//Viết hàm generatePlayerSeasonReport(playerName, teamHistory) nhận vào

const generatePlayerSeasonReport = (playerName, teamHistory) => {
    //Tìm object của cầu thủ có tên trùng playerName (dùng find)
    const confirm = teamHistory.find((element) => {
        return element.name.toLowerCase().include(playerName.toLowerCase().trim());
    });

    if(confirm == undefined){
        console.log(`Không tìm thấy cầu thủ tên ${playerName}`);
    }

    //object cấu trúc
    const report = {
        name:
        position:
        nationality:
        careersStats:{
            totalMatches:
            totalGoals:
            totalYealowCards:
            averageGoalsPerMatch:
            averageAssistsPerMatch:
            bestSeason: {
                season:
                goals:
                assists:
            }
        }
    }

 //tính toán carrerStats
   
}

