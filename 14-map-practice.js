"use strict";
const nums = [1, 2, 3, 4, 5, 6];

console.log(nums.map(hi => (hi * 2)));
const prices = [100, 250, 400];
const newarr = prices.map((r, i) => `${i + 1}: ₹${r}`);
console.log(newarr, prices);

function map(arr, fn) {         //map fn background
    const result = [];


    for (let i = 0; i < arr.length; i++) {
        const currentElement = arr[i];
        const num = fn(currentElement);
        result.push(num);
    }
    return result
}
console.log(map(nums, hi => hi * 2));
console.log(map(prices, p => `₹${p}`));