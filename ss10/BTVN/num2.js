//Object cho sẵn

const player = {
    name: "De Bruyne",
    position: "Midfielder",
    age: 8,
    goals: 25,
    assists: 25,
    matchesPlayed: 35,
};

//Viết hàm
const addPerformanceScore = (player) => {
    //Tính hiệu suất mỗi trận = (goals + assists) / matchesPlayed (làm tròn 2 chữ số thập phân)
    const productivity = (player.goals + player.assists) / player.matchesPlayed;
    const performancePerMatch = productivity.toFixed(2);
    player.performancePerMatch = performancePerMatch;
    //Nếu performancePerMatch ≥ 1.0 thì thêm thuộc tính isKeyPlayer: true, ngược lại false
    if(performancePerMatch >= 0){
        player.isKeyPlayer = 'true';
    }else{
        player.isKeyPlayer = 'false';
    }

    console.log(player);
    
};

addPerformanceScore(player);
