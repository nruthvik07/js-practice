"use strict";

function isLeapYear(year) {
    if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
        console.log(`${year}: leap year`);
    } else {
        console.log(`${year}: not a leap year`);
    }
}

isLeapYear(2024);
isLeapYear(2023);
isLeapYear(1900);
isLeapYear(2000);
isLeapYear(2100);
