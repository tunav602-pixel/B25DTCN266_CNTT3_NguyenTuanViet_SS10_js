let array = []; // Thông qua index
console.log(typeof array);

//Object: Thuộc tính key - tên của thuộc tính : value - giá trị của thuộc tính
//Khởi tạo object:
    let person = {

    }

    let person_v2 = {
        id: 0,
        fullName: "Đạt bé bỏng",
        age: 19,
        sex: "Male",

    };
    console.log(person_v2);


    //CRUD: Create - Read - Upadte - Delete

    //Read
    
    //Dot Notation vs Bracket Notation
    //Dot Notation
    console.log(`Tên của bạn là :${person_v2.fullName}`);

    //Bracket Notation
    console.log(`Tên của bạn là :${person_v2[fullName]}`);
    
  //Create
  person_v2.email = "datdz@gmail.com";
  person_v2.handleSay = () => {
    console.log(`Xin chào các bạn mình là đạt bé bỏng`);
   
  };
  console.log(person_v2.handleSay());

  //Update
  person_v2.age = 20;

  //Delete
  delete person_v2.fullName;
  console.log(person_v2);
  
  let animalDog = {
    name : "Join",
    age: 2,

  }
  let person_v5 = {
    email: "cute@gmail.com"
  }

  let animalCat = {
      ...animalDog,
      ...person_v5,
      age: 3,
      id: 0,
  };
  console.log(animalCat);
  
  //Array Object
  const players = [
    {id: 0 , name : "Đạt bé bỏng" , age : 19, goals: -1},
    {id : 1 , name : "Bệu", age : 19 , goals: 0},
  ];

  //in ra màn hình các cầu thủ ghi bàn phản lưới nhà (goals < 0)
  //Hiện thị theo format Tên - Số bàn phản
  const listPlayer = players.filter((player) => {
       return player.goals < 0;
  });
   

  listPlayer.forEach((player) => {
    console.log(`${player.name} - ${player.goals}`);
    
  })
  console.log(listPlayer);
  
  //Object lồng nhau
  let person_vmax = {
    id: 1,
    fullName: {
        firstName: "Đạt",
        lastName: "Bé Bỏng",
    },
  };

  console.log(person_vmax.fullName.firstName);
  

  //Duyệt qua object
  console.log(Object.keys(person_vmax));
  console.log((Object.values(person_vmax)));
  console.log(Object.entries(person_vmax));
  
  for (const [key , value] of Object.entries(person_vmax)){
       console.log(key, value);
       
  }

   let arrayList = ["id", 0];
   //let nameId = arrayList[0];
   //let valueId = arrayList[1];
   
   let[nameId, valueId] = arrayList;
  
 
  

    