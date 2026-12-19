"use strict";

function ticketPrice(age, isWeekend) {
    if (typeof age !== "number" || age < 0) {
        console.log("Invalid age");
        return;
    }

    if (age < 5) {
        console.log(`Age ${age}: Free`);
        return;
    }

    let price = 0;

    if (age <= 12) {
        price = 100;
    } else if (age <= 59) {
        price = 250;
    } else {
        price = 150;
    }

    if (isWeekend) {
        price = price + 50;
    }

    console.log(`Age ${age}: ₹${price}`);
}

ticketPrice(4, false);
ticketPrice(5, false);
ticketPrice(12, false);
ticketPrice(13, false);
ticketPrice(59, false);
ticketPrice(60, false);
ticketPrice(-3, false);
ticketPrice("abc", false);
ticketPrice(4, true);
ticketPrice(60, true);
