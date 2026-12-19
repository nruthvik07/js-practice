"use strict";

function check(users) {
    let result = [];

    for (let i = 0; i < users.length; i++) {
        
        if (users[i].age > 18 && users[i].gender?.toLowerCase() === "male") {
            result.push(users[i]);
        }
    }

    return result;
}

let users = [
    {
        name: "krishna",
        age: 122,
        gender: "Male"
    },
    {
        name: "priya",
        age: 2,
        gender: "Female"
    },
    {
        name: "raju",
        age: 18,
        gender: "non binary"
    },
    {
        name: "harkirat",
        age: 22,
        gender: "Male"
    },
    {
        name: "sia",
        age: 36,
        gender: "FemAle"
    },
    {
        name: "rahul",
        age: 30,
        gender: "male"
    },
    // #1: User with missing gender field
    {
        name: "ghost",
        age: 40
    },
    // #2: Exactly 18-year-old male (tests the > 18 boundary)
    {
        name: "arjun",
        age: 18,
        gender: "male"
    }
];

console.log(check(users));

//  No-match call using only non-matching users from the same array (prints [])
console.log(check([users[1], users[2], users[6], users[7]]));
