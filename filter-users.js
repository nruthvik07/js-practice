function check(users) {
    let result = [];                       // 1. empty array before the loop

    for (let i = 0; i < users.length; i++) {
        if (users[i].age > 18 && users[i].gender.toLowerCase() === "male") {
            result.push(users[i]);         // 2. add the whole user, keep looping
        }
    }

    return result;                        
}


let  users=[{
    name:"sohan",
    age:12,
    gender:"male"
},{
    name:"priya",
    age:42,
    gender:"Female"
},{
    name:"raju",
    age:18,
    gender:"non binary"
},
{
    name:"harkirat",
    age:22,
    gender:"Male"
},{
    name:"siri",
    age:36,
    gender:"FemAle"
},{
    name: "arjun", 
    age: 30, 
    gender: "male"
}];

console.log(check(users));
