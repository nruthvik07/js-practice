"use strict";

function isLegal(user) {
  if (user.age >= 18) {
    console.log(user.name + " is allowed to vote");
  } else {
    console.log(user.name + " is not allowed to vote");
  }
}
let users = [
  {
    name: "harkirat",
    age: 20,
    password: 1234,
    addresses: [
      {
        city: "delhi",
        building: 60,
        pincode: 12345,
      },
      {
        city: "banglore",
        building: 10,
        pincode: 567800,
      },
    ],
  },
  {
    name: "rohit",
    age: 1,
    password: "secret123",
    addresses: [
      {
        city: "chandigadh",
        building: 40,
        pincode: 560123,
      },
    ],
  },
  {
    name: "sohan",
    age: 123,
    password: "sohan67",
    addresses: [],
  },
  {
    name: "mukesh",
    age: 90,
    password: "lol123",
    addresses: [],
  }
];

isLegal(users[0]);
isLegal(users[1]); 
isLegal(users[2]);
let a=users[0].addresses[1]?.city;
console.log(a);