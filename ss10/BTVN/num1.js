//Object cho sẵn

const player = {
    name: "Messi",
    position: "Forward",
    age: 36,
    goals: 25,
    assists: 15,
};

const showPlayerInfo = (player) =>{
    console.log(player);
    console.log(`Tổng đóng góp: ${player.goals +player.assists}`);
    
    
}
showPlayerInfo(player);