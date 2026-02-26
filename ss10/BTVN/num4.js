//mảng cho sẵn
const players = [
  { name: "Messi", years: 18, salary: 100 },
  { name: "Ronaldo", years: 20, salary: 95 },
  { name: "Neymar", years: 12, salary: 90 },
  { name: "Mbappe", years: 7, salary: 85 },
  { name: "Haaland", years: 5, salary: 80 },
  { name: "Modric", years: 22, salary: 70 },
  { name: "Benzema", years: 19, salary: 75 }
];

//Viết hàm analyzeSalary(minYears, teamPlayers) nhận vào:
//minYears: số năm thi đấu tối thiểu
//teamPlayers: mảng players

const analyzeSalary = (minYears, teamPlayers) =>{
    //Lọc ra các cầu thủ có years >= minYears
    //Tính tổng lương (salary) của các cầu thủ đã lọc
    const salary = teamPlayers.filter(element => element.years >= minYears)
                              .reduce((acc, element) => {
                                return acc + element.salary;
                              },0);

                              let maxPlayer = teamPlayers[0];

                              for(let i in teamPlayers){
                                  if(teamPlayers[i].salary > maxPlayer.salary){
                                      maxPlayer  = teamPlayers[i];
                                    }
                                }
                                
                                let minPlayer = teamPlayers[0];
                                for(let i in teamPlayers){
                                    if(teamPlayers[i].salary < minPlayer.salary){
                                        minPlayer = teamPlayers[i];
                                    }
                                }
                                
                                const theBestPerson = [];
                                theBestPerson.totalSalary = salary;
                                theBestPerson.highestPaid = maxPlayer;
                                theBestPerson.lowerPaid = minPlayer;
                                //in ra toàn bộ
                                console.log(theBestPerson);  
    }

    let minYears = +prompt("Nhập số năm thi đấu tối thiểu: ");
    analyzeSalary(minYears, players);
