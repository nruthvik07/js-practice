"use strict";

// Arrow functions
const isAllowedToVote = (age) => age >= 18;
console.log(isAllowedToVote(23));                       // true

const isUserAllowedToOpenBank = (age, minBalance) => age >= 18 && minBalance >= 5000;
console.log(isUserAllowedToOpenBank(20, 6000));         // true

// Array methods
const fruits = ['apple', 'kiwi', 'tarbooj', 'santra'];

fruits.push('Mangoo');                                  // add to end
console.log(fruits.length);                             // 5
console.log(fruits.includes('orange'));                 // false (exact match only)

const middleTwo = fruits.slice(1, 3);                   // index 1 and 2, end excluded
console.log(middleTwo);                                 // [ 'kiwi', 'tarbooj' ]

console.log(fruits.pop());                              // Mangoo (removes + returns last)
console.log(fruits.includes('piyush'));                 // false
console.log(fruits.indexOf('kiwi'));                    // 1 (-1 if not found)

// forEach with an arrow callback
fruits.forEach((element) => console.log(element));