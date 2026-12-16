"use strict";

const n = 15;

if (n < 1) {
    console.log("Invalid N");
} else {
    let fizzCount = 0;
    let buzzCount = 0;
    let fizzBuzzCount = 0;
    let numberCount = 0;

    for (let i = 1; i <= n; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("FizzBuzz");
            fizzBuzzCount++;
        } else if (i % 3 === 0) {
            console.log("Fizz");
            fizzCount++;
        } else if (i % 5 === 0) {
            console.log("Buzz");
            buzzCount++;
        } else {
            console.log(i);
            numberCount++;
        }
    }

    console.log(
        `Fizz: ${fizzCount}, Buzz: ${buzzCount}, FizzBuzz: ${fizzBuzzCount}, Numbers: ${numberCount}`
    );
}
