let squad = [

    { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },

    { id: 2, name: "Tran Van B", goals: 5,  position: "MF" },

    { id: 3, name: "Le Van C",   goals: 0,  position: "DF" },

    { id: 4, name: "Pham Van D", goals: 12, position: "FW" },

    { id: 5, name: "Dang Van E", goals: 0,  position: "GK" }

];

//Xem đội hình
 const displayListPlayer = (listPlayer) =>{
     listPlayer.forEach((player) => {
        console.log(`Mã ${player.id} - ${player.name} (${player.position}): ${player.goals} bàn`);
     });
 };

 //Thêm cầu thủ mới
 const newPlayer = {};
 const createNewPerson = (newName , newGoal , newPerform , listPlayer) =>{
     newPlayer.name = newName; // tên cầu thủ mới
     newPlayer.goals = newGoal; // bàn thắng của cầu thủ mới
     newPlayer.position = newPerform; // vị trí chơi của cầu thủ mới
     newPlayer.id = listPlayer.length + 1; //id mới của cầu thủ mới

     //thêm vào mảng lớn
     listPlayer.push(newPlayer);

 };

 //Tìm cầu thủ theo id
 const lookingforId = (lookforId, listPlayerID) => {
    //- Dùng hàm `find()` để tìm đối tượng có `player.id` trùng với ID nhập vào.
    const findID = listPlayerID.find((player) => {
        return player.id === lookforId;
    });

    if(findID == undefined){
        console.log("Không tìm thấy");
    }else{
        console.log(`Mã ${findID.id} - ${findID.name} (${findID.position}): ${findID.goals} bàn`);
    }
 };


 //Cập nhật thành tích
 const updateVersion = (lookforUpdateID, listPlayerUpdate) =>{
      const upatedFindID = listPlayerUpdate.find((player) => {
        return player.id === lookforUpdateID;
    });

    if(upatedFindID == undefined){
        console.log("Không tìm thấy");
    }else{
        upatedFindID.goals += 1;
        console.log(`Đã cập nhật: ${upatedFindID.name} hiện có ${upatedFindID.goals} bàn thắng`);
    }
 };

 //Xóa hay chuyển nhượng cầu thủ
  
 const deletePlayer = (deleteId , listPlayer) => {
    const index = listPlayer.findIndex(element => element.id === deleteId);
    listPlayer.splice(index, 1);
    console.log(`Đã xóa cầu thủ thành công`);
    

 }
        
let choice;
const Menu = () =>{
      choice = +prompt(`
        --- FOOTBALL MANAGER PRO ---

1. Xem đội hình

2. Thêm cầu thủ

3. Tìm kiếm (theo ID)

4. Cập nhật bàn thắng

5. Xóa cầu thủ (Chuyển nhượng)

0. Thoát
Mời bạn nhập chức năng: `);
};

do{
    Menu();
    switch (choice) {
        case 1:
            displayListPlayer(squad);
            break;
        case 2:
            let newName = prompt("Nhập tên mới của cầu thủ: ");
            let newGoal = +prompt("Nhập số bàn thắng của cầu thủ mới");
            let newPerform = prompt("Nhập vị trí của cầu thủ mới");

            createNewPerson(newName, newGoal, newPerform , squad);
            break;
        
        case 3:
            let lookforId = +prompt("Nhập id cầu thủ cần tìm");
            lookingforId(lookforId, squad);
            break;
        
        case 4:
            let lookforUpdateID = +prompt("Nhập id cầu thủ cần cập nhật");
            updateVersion(lookforUpdateID, squad);
            break;
        
        case 5:
            let deleteId = prompt("Nhập id cầu thủ chuyển nhượng:");
            deletePlayer(deleteId, squad);
            break;
        
        case 0:
            alert("Củm ơn bạn đã đễn với chương trình của chúng tôi");
            break;
    
        default:
            break;
    }
}while(choice != 0);